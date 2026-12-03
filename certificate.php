<?php
/**
 * GET /certificate.php?code=ITC-xxxxxxxxxxxxxxxx
 *
 * Public certificate lookup / verification. Anyone with a certificate
 * code can confirm it's genuine — that's the whole point of the code.
 *
 * Response (200):
 *   { "found": true,
 *     "holder_name":   "22Pair Yesaya",
 *     "course_name":   "Income Tax",
 *     "lessons_total": 31,
 *     "issued_at":     "2026-05-19 12:00:00",
 *     "cert_code":     "ITC-3f9a..." }
 *
 *   { "found": false }   — unknown / malformed code
 *
 * Deliberately NOT exposed: email, user_id, anything else about the
 * holder. A verifier only needs the name on the certificate.
 *
 * GET only. No auth required — verification must work for third parties
 * (e.g. an employer) who don't have a TaxTami account.
 */

declare(strict_types=1);
require_once __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    json_out(['error' => 'Method not allowed'], 405);
}

$code = trim((string)($_GET['code'] ?? ''));

// Codes are "<TAG>-<hex>" — letters, digits and a single dash (bin2hex emits lowercase),
// max 20 chars (CHAR(20) column). Reject anything else without a DB hit.
if ($code === '' || strlen($code) > 20 || !preg_match('/^[A-Za-z0-9-]{4,20}$/', $code)) {
    json_out(['found' => false]);
}

$stmt = db()->prepare(
    'SELECT c.course_name, c.lessons_total, c.cert_code, c.issued_at,
            u.display_name AS holder_name
       FROM certificates c
       JOIN users        u ON u.id = c.user_id
      WHERE c.cert_code = :code
      LIMIT 1'
);
$stmt->execute(['code' => $code]);
$row = $stmt->fetch();

if (!$row) {
    json_out(['found' => false]);
}

json_out([
    'found'         => true,
    'holder_name'   => $row['holder_name'],
    'course_name'   => $row['course_name'],
    'lessons_total' => (int)$row['lessons_total'],
    'issued_at'     => $row['issued_at'],
    'cert_code'     => $row['cert_code'],
]);
