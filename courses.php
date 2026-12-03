<?php
/**
 * TaxTami — shared course catalogue.
 *
 * Single source of truth for the seven courses. Required by:
 *   - progress-summary.php  (per-course progress, certificate counts)
 *   - progress-set.php      (auto-award a certificate on course completion)
 *   - certificate.php       (certificate issuing / lookup)
 *
 * Each course:
 *   id     — short stable key, also the certificates.course_id value
 *   name   — display name (snapshotted into a certificate when issued)
 *   prefix — lesson-slug prefix that places a lesson in this course
 *   total  — published lesson count; MUST match dashboard.html's COURSES
 *            array and the hub-page lesson counts
 *
 * NOTE on bucketing: a lesson belongs to a course when its slug starts
 * with the course prefix. The prefixes are mutually exclusive, but order
 * still matters for safety — course_for() returns the first match.
 */

declare(strict_types=1);

const TAXTAMI_COURSES = [
    ['id' => 'itc',   'name' => 'Income Tax',            'prefix' => 'itc',         'total' => 31],
    ['id' => 'vat',   'name' => 'Value Added Tax',       'prefix' => 'vat',         'total' => 24],
    ['id' => 'cgt',   'name' => 'Capital Gains Tax',     'prefix' => 'cgt',         'total' => 22],
    ['id' => 'debt',  'name' => 'ZIMRA Debt Management', 'prefix' => 'debt',        'total' => 24],
    ['id' => 'tarms', 'name' => 'TaRMS Essentials',      'prefix' => 'tarms',       'total' => 44],
    ['id' => 'cust',  'name' => 'Customs',               'prefix' => 'cust',        'total' => 43],
    ['id' => 'calc',  'name' => 'Tax Calculators',       'prefix' => 'calculator-', 'total' => 27],
];

/**
 * Return the course_id a lesson slug belongs to, or null if no prefix
 * matches (e.g. a menu page slug that should never have been tracked).
 */
function course_for(string $slug): ?string {
    foreach (TAXTAMI_COURSES as $c) {
        if (str_starts_with($slug, $c['prefix'])) return $c['id'];
    }
    return null;
}

/** Return the full course row for a course_id, or null. */
function course_meta(string $courseId): ?array {
    foreach (TAXTAMI_COURSES as $c) {
        if ($c['id'] === $courseId) return $c;
    }
    return null;
}
