<?php
/**
 * GET /progress-summary.php
 *
 * Returns the current user's dashboard data in one shot:
 *   {
 *     "stats": {
 *       "completed":      <int>,    // distinct lessons with status='completed'
 *       "in_progress":    <int>,    // courses with >=1 lesson started but not all completed
 *       "certificates":   <int>,    // rows in the certificates table
 *       "avg_quiz":       null      // reserved — no interactive quizzes on the site yet
 *     },
 *     "courses": [
 *       { "id": "itc", "total": 31, "completed": 4, "in_progress": 2,
 *         "percent": 13, "certificate": null|"<cert_code>" },
 *       ...
 *     ],
 *     "recent": [
 *       { "slug": "itcadministration", "course": "itc",
 *         "status": "completed", "last_seen": "2026-05-19 11:14:02" },
 *       ...
 *     ],
 *     "certificates": [
 *       { "course_id": "itc", "course_name": "Income Tax",
 *         "cert_code": "ITC-3f9a...", "issued_at": "2026-05-19 12:00:00" },
 *       ...
 *     ]
 *   }
 *
 * 401 if not signed in.
 *
 * NOTE: bucketing lessons into courses is done by slug prefix (itc*, vat*,
 * cgt*, debt*, tarms*, cust*, calculator-*) — see courses.php.
 */

declare(strict_types=1);
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/courses.php';

// GET only — POST would imply state change, which this endpoint doesn't do.
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    json_out(['error' => 'Method not allowed'], 405);
}

$user = require_login();
$uid  = (int)$user['id'];

// ──────────────────────────────────────────────────────────────────────────
// Pull every progress row for this user in one query. The table is keyed
// on (user_id, lesson_slug) so this is one index scan per user — fast.
// ──────────────────────────────────────────────────────────────────────────
$rows = db()->prepare(
    'SELECT lesson_slug, status, percent_complete, last_seen_at
       FROM lesson_progress
      WHERE user_id = :uid'
);
$rows->execute(['uid' => $uid]);
$progress = $rows->fetchAll();

// ──────────────────────────────────────────────────────────────────────────
// Certificates the user already holds, keyed by course_id.
// ──────────────────────────────────────────────────────────────────────────
$certRows = db()->prepare(
    'SELECT course_id, course_name, cert_code, issued_at
       FROM certificates
      WHERE user_id = :uid
      ORDER BY issued_at DESC'
);
$certRows->execute(['uid' => $uid]);
$certificates = $certRows->fetchAll();

$certByCourse = [];
foreach ($certificates as $c) {
    $certByCourse[$c['course_id']] = $c['cert_code'];
}

// Initialise per-course counters from the shared catalogue.
$courseAgg = [];
foreach (TAXTAMI_COURSES as $c) {
    $courseAgg[$c['id']] = [
        'id'          => $c['id'],
        'total'       => $c['total'],
        'completed'   => 0,
        'in_progress' => 0,
    ];
}

$totalCompleted = 0;
foreach ($progress as $p) {
    $cid = course_for($p['lesson_slug']);
    if ($cid === null || !isset($courseAgg[$cid])) continue;
    if ($p['status'] === 'completed') {
        $courseAgg[$cid]['completed']++;
        $totalCompleted++;
    } elseif ($p['status'] === 'in_progress') {
        $courseAgg[$cid]['in_progress']++;
    }
}

// Courses where the user has at least one lesson opened but not all done.
$coursesInProgress = 0;
$courseList = [];
foreach ($courseAgg as $cid => $row) {
    $row['percent'] = $row['total'] > 0
        ? (int)round(100 * $row['completed'] / $row['total'])
        : 0;
    $hasActivity = $row['completed'] > 0 || $row['in_progress'] > 0;
    $isComplete  = $row['completed'] >= $row['total'] && $row['total'] > 0;
    if ($hasActivity && !$isComplete) $coursesInProgress++;
    $row['certificate'] = $certByCourse[$cid] ?? null;
    $courseList[] = $row;
}

// ──────────────────────────────────────────────────────────────────────────
// Recent activity — last 5 rows by last_seen_at.
// ──────────────────────────────────────────────────────────────────────────
$rec = db()->prepare(
    'SELECT lesson_slug, status, last_seen_at
       FROM lesson_progress
      WHERE user_id = :uid
      ORDER BY last_seen_at DESC
      LIMIT 5'
);
$rec->execute(['uid' => $uid]);
$recent = [];
foreach ($rec->fetchAll() as $r) {
    $recent[] = [
        'slug'      => $r['lesson_slug'],
        'course'    => course_for($r['lesson_slug']),
        'status'    => $r['status'],
        'last_seen' => $r['last_seen_at'],
    ];
}

// ──────────────────────────────────────────────────────────────────────────
// Response
// ──────────────────────────────────────────────────────────────────────────
json_out([
    'stats' => [
        'completed'    => $totalCompleted,
        'in_progress'  => $coursesInProgress,
        'certificates' => count($certificates),
        'avg_quiz'     => null,   // reserved — no interactive quizzes yet
    ],
    'courses'      => $courseList,
    'recent'       => $recent,
    'certificates' => $certificates,
]);
