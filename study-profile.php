<?php
/**
 * /study-profile.php — a signed-in learner's onboarding answers (study-plan.html).
 *
 *   GET                      → { profile: {...} | null }
 *   POST { consent: true, role, org, courses[], weeks, days, start }
 *                            → { ok: true, profile: {...} }     saves (insert or replace)
 *   POST { delete: true }    → { ok: true, profile: null }      removes everything held here
 *
 * Nothing is stored unless the body carries consent === true: the learner ticked
 * "Save my answers to my TaxTami account" on the form. Without it the answers stay
 * in the learner's browser and this endpoint is never called.
 *
 * Only fixed choices are accepted. role and org must be one of the lists below (the
 * same lists as js/study-plan.js and the Android app); there is no free-text field,
 * so an employer's name or anything else typed by hand cannot be stored. The
 * learner's name is not taken here: the account already has it.
 *
 * Table: study_profiles (migration-study-profile.sql). 401 if not signed in.
 */

declare(strict_types=1);
require_once __DIR__ . '/db.php';

const STUDY_ROLES = ['Student', 'Accountant or tax practitioner', 'Business owner', 'Employee', 'Other'];
const STUDY_ORGANISATIONS = ['Own business', 'Company', 'Accounting or tax firm', 'Public sector', 'NGO', 'School or university', 'None'];
const STUDY_WEEKS = [2, 4, 6, 8, 12, 16];

$u   = require_login();
$uid = (int)$u['id'];

/** The stored row in the shape the page uses, or null. */
function study_profile_row(int $uid): ?array {
    $st = db()->prepare(
        'SELECT role, organisation, courses, weeks, days_per_week, start_day, consented_at
           FROM study_profiles
          WHERE user_id = :uid'
    );
    $st->execute(['uid' => $uid]);
    $r = $st->fetch();
    if (!$r) return null;
    return [
        'role'         => (string)($r['role'] ?? ''),
        'org'          => (string)($r['organisation'] ?? ''),
        'courses'      => $r['courses'] === '' ? [] : explode('|', $r['courses']),
        'weeks'        => (int)$r['weeks'],
        'days'         => (int)$r['days_per_week'],
        'start'        => (int)$r['start_day'],
        'consented_at' => $r['consented_at'],
    ];
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    json_out(['profile' => study_profile_row($uid)]);
}

require_post();
$in = json_in();

// ── Delete: the learner asked for what is held here to be removed ─────────
if (($in['delete'] ?? false) === true) {
    db()->prepare('DELETE FROM study_profiles WHERE user_id = :uid')->execute(['uid' => $uid]);
    json_out(['ok' => true, 'profile' => null]);
}

// ── Save: only with the learner's consent ─────────────────────────────────
if (($in['consent'] ?? false) !== true) {
    bad_request('Consent is required to save these answers.');
}

$role = (string)($in['role'] ?? '');
$org  = (string)($in['org']  ?? '');
if ($role !== '' && !in_array($role, STUDY_ROLES, true))        bad_request('Invalid role.');
if ($org  !== '' && !in_array($org, STUDY_ORGANISATIONS, true)) bad_request('Invalid organisation.');

$courses = $in['courses'] ?? [];
if (!is_array($courses) || count($courses) > 20) bad_request('Invalid courses.');
$clean = [];
foreach ($courses as $c) {
    if (!is_string($c) || !preg_match('/^M\d{1,2}$/', $c)) bad_request('Invalid course.');
    $clean[$c] = true;                       // de-duplicate, keep order
}
$courseList = implode('|', array_keys($clean));

$weeks = (int)($in['weeks'] ?? 0);
$days  = (int)($in['days']  ?? 5);
$start = (int)($in['start'] ?? 0);
if ($weeks !== 0 && !in_array($weeks, STUDY_WEEKS, true)) bad_request('Invalid weeks.');
if ($days < 3 || $days > 7)                               bad_request('Invalid study days.');
if ($start < 0 || $start > 100000)                        bad_request('Invalid start day.');

// consented_at keeps the first time the learner agreed; later saves leave it alone.
$st = db()->prepare(
    'INSERT INTO study_profiles
         (user_id, role, organisation, courses, weeks, days_per_week, start_day)
     VALUES
         (:uid, :role, :org, :courses, :weeks, :days, :start)
     ON DUPLICATE KEY UPDATE
         role          = VALUES(role),
         organisation  = VALUES(organisation),
         courses       = VALUES(courses),
         weeks         = VALUES(weeks),
         days_per_week = VALUES(days_per_week),
         start_day     = VALUES(start_day)'
);
$st->execute([
    'uid'     => $uid,
    'role'    => $role === '' ? null : $role,
    'org'     => $org  === '' ? null : $org,
    'courses' => $courseList,
    'weeks'   => $weeks,
    'days'    => $days,
    'start'   => $start,
]);

json_out(['ok' => true, 'profile' => study_profile_row($uid)]);
