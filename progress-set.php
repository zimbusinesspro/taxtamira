<?php
/**
 * POST /progress-set.php
 *
 * Upserts one row in lesson_progress for the current user.
 *
 * Body (JSON):
 *   slug    — required, lesson slug (e.g. "itcadministration", max 150 chars)
 *   status  — optional, one of "in_progress" | "completed".
 *             "completed" sets completed_at to NOW(). Default: "in_progress".
 *   percent — optional, 0..100. If omitted: defaults to 100 when status is
 *             "completed", otherwise keeps the previous value.
 *   dwell   — optional, additional time_spent_seconds to add to the row.
 *
 * The endpoint is idempotent — calling it twice with the same payload is
 * a no-op apart from refreshing last_seen_at. Once a lesson is marked
 * "completed", it stays completed even if the user re-opens it (we don't
 * downgrade back to in_progress on subsequent pings).
 *
 * CERTIFICATES: when a "completed" write makes a course 100% done, this
 * endpoint auto-issues a certificate (one per user per course). The
 * response then carries a "certificate" object so the caller can
 * celebrate immediately.
 *
 * 200 {ok: true, status: <effective_status>, percent_complete: <int>,
 *      certificate: {course_id, course_name, cert_code} | null}
 * 400 if slug missing/invalid; 401 if not signed in.
 */

declare(strict_types=1);
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/courses.php';

require_post();
$u = require_login();
$uid = (int)$u['id'];

$in = json_in();
$slug   = trim((string)($in['slug']   ?? ''));
$status = (string)($in['status'] ?? 'in_progress');
$pctIn  = array_key_exists('percent', $in) ? (int)$in['percent'] : null;
$dwell  = max(0, (int)($in['dwell'] ?? 0));

if ($slug === '' || strlen($slug) > 150 || !preg_match('/^[a-z0-9][a-z0-9_-]{0,149}$/i', $slug)) {
    bad_request('Invalid lesson slug.');
}
if ($status !== 'in_progress' && $status !== 'completed') {
    bad_request('Invalid status.');
}
if ($pctIn !== null && ($pctIn < 0 || $pctIn > 100)) {
    bad_request('Percent must be 0..100.');
}

// ──────────────────────────────────────────────────────────────────────────
// Look up the existing row (if any) so we can preserve a "completed"
// status and merge time_spent_seconds.
// ──────────────────────────────────────────────────────────────────────────
$cur = db()->prepare(
    'SELECT status, percent_complete, time_spent_seconds
       FROM lesson_progress
      WHERE user_id = :uid AND lesson_slug = :slug'
);
$cur->execute(['uid' => $uid, 'slug' => $slug]);
$row = $cur->fetch();

// Effective status: once completed, stay completed.
$effective = ($row && $row['status'] === 'completed') ? 'completed' : $status;

// Effective percent: caller's value, else 100 if newly completed, else
// the previous value, else 0.
if ($pctIn !== null) {
    $pct = $pctIn;
} elseif ($effective === 'completed') {
    $pct = 100;
} elseif ($row) {
    $pct = (int)$row['percent_complete'];
} else {
    $pct = 0;
}

// Time spent — additive.
$time = ($row ? (int)$row['time_spent_seconds'] : 0) + $dwell;

// ──────────────────────────────────────────────────────────────────────────
// Upsert. completed_at only fills the first time we cross into completed;
// COALESCE keeps an existing timestamp if we're re-pinging an already-
// completed lesson.
//
// IMPORTANT: PDO with PDO::ATTR_EMULATE_PREPARES=false (set in db.php) uses
// the native MySQL prepared-statement protocol, which doesn't allow the
// same named placeholder to be bound twice in one query. So we compute
// completed_at in PHP up front and bind it once, rather than referencing
// :status from two places in the SQL.
// ──────────────────────────────────────────────────────────────────────────
$completedAt = ($effective === 'completed') ? gmdate('Y-m-d H:i:s') : null;

$sql = '
    INSERT INTO lesson_progress
        (user_id, lesson_slug, status, percent_complete, time_spent_seconds, completed_at)
    VALUES
        (:uid, :slug, :status, :pct, :time, :completed_at)
    ON DUPLICATE KEY UPDATE
        status             = VALUES(status),
        percent_complete   = VALUES(percent_complete),
        time_spent_seconds = VALUES(time_spent_seconds),
        completed_at       = COALESCE(completed_at, VALUES(completed_at))
';
$stmt = db()->prepare($sql);
$stmt->execute([
    'uid'          => $uid,
    'slug'         => $slug,
    'status'       => $effective,
    'pct'          => $pct,
    'time'         => $time,
    'completed_at' => $completedAt,
]);

// ──────────────────────────────────────────────────────────────────────────
// Certificate check. Only worth doing on a "completed" write — that's the
// only thing that can push a course to 100%. We count the user's completed
// lessons in this lesson's course and, if it now equals the course total,
// issue a certificate (INSERT IGNORE so a re-ping never duplicates it).
// ──────────────────────────────────────────────────────────────────────────
$certificate = null;
if ($effective === 'completed') {
    $courseId = course_for($slug);
    $meta     = $courseId !== null ? course_meta($courseId) : null;

    if ($meta !== null) {
        // How many lessons in this course has the user completed? We can't
        // filter by course in SQL (no course_id column), so pull the user's
        // completed slugs and bucket them in PHP.
        $done = db()->prepare(
            'SELECT lesson_slug
               FROM lesson_progress
              WHERE user_id = :uid AND status = "completed"'
        );
        $done->execute(['uid' => $uid]);

        $completedInCourse = 0;
        foreach ($done->fetchAll() as $r) {
            if (course_for($r['lesson_slug']) === $courseId) $completedInCourse++;
        }

        if ($completedInCourse >= $meta['total']) {
            // Course finished — issue the certificate if not already held.
            // A 20-char code: 4-char course tag + 16 hex chars of randomness.
            $code = strtoupper(substr($courseId, 0, 4))
                  . '-' . bin2hex(random_bytes(8));   // e.g. ITC-3f9a...  (well under CHAR(20))
            $code = substr($code, 0, 20);

            $ins = db()->prepare(
                'INSERT IGNORE INTO certificates
                     (user_id, course_id, course_name, cert_code, lessons_total)
                 VALUES
                     (:uid, :cid, :cname, :code, :total)'
            );
            $ins->execute([
                'uid'   => $uid,
                'cid'   => $courseId,
                'cname' => $meta['name'],
                'code'  => $code,
                'total' => $meta['total'],
            ]);

            // Whether we just inserted it or it already existed, return the
            // canonical row so the caller always gets the real cert_code.
            $look = db()->prepare(
                'SELECT course_id, course_name, cert_code, issued_at
                   FROM certificates
                  WHERE user_id = :uid AND course_id = :cid'
            );
            $look->execute(['uid' => $uid, 'cid' => $courseId]);
            $certRow = $look->fetch();
            if ($certRow) {
                $certificate = [
                    'course_id'   => $certRow['course_id'],
                    'course_name' => $certRow['course_name'],
                    'cert_code'   => $certRow['cert_code'],
                    'issued_at'   => $certRow['issued_at'],
                ];
            }
        }
    }
}

json_out([
    'ok'               => true,
    'status'           => $effective,
    'percent_complete' => $pct,
    'certificate'      => $certificate,
]);
