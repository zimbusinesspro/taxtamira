<?php
/**
 * POST /bookmark-toggle.php
 *
 * Toggle a bookmark for the current user.
 *
 * Body (JSON):
 *   slug   — required, lesson slug (max 150 chars)
 *   title  — optional, lesson title snapshot (max 255 chars). Only used
 *            on insert so the bookmark list still reads nicely if the
 *            lesson is later renamed/removed.
 *
 * Response:
 *   { ok: true, bookmarked: true|false }
 *
 * Idempotent — the unique (user_id, lesson_slug) index means a duplicate
 * insert is impossible. If a row already exists, we delete it; otherwise
 * we insert it. No 'set' / 'unset' parameter — the client just keeps
 * calling toggle and we maintain the source of truth.
 *
 * 400 if slug missing/invalid; 401 if not signed in.
 */

declare(strict_types=1);
require_once __DIR__ . '/db.php';

require_post();
$u   = require_login();
$uid = (int)$u['id'];

$in    = json_in();
$slug  = trim((string)($in['slug']  ?? ''));
$title = trim((string)($in['title'] ?? ''));

if ($slug === '' || strlen($slug) > 150 || !preg_match('/^[a-z0-9][a-z0-9_-]{0,149}$/i', $slug)) {
    bad_request('Invalid lesson slug.');
}
if (strlen($title) > 255) {
    $title = substr($title, 0, 255);
}

$pdo = db();

// Check whether this row exists. Two queries instead of a clever single
// statement keeps the toggle semantics readable — and the unique index
// keeps both branches at one row touched.
$probe = $pdo->prepare(
    'SELECT id FROM bookmarks WHERE user_id = :uid AND lesson_slug = :slug LIMIT 1'
);
$probe->execute(['uid' => $uid, 'slug' => $slug]);
$existing = $probe->fetchColumn();

if ($existing) {
    $del = $pdo->prepare('DELETE FROM bookmarks WHERE id = :id');
    $del->execute(['id' => $existing]);
    json_out(['ok' => true, 'bookmarked' => false]);
}

$ins = $pdo->prepare(
    'INSERT INTO bookmarks (user_id, lesson_slug, lesson_title)
     VALUES (:uid, :slug, :title)'
);
$ins->execute([
    'uid'   => $uid,
    'slug'  => $slug,
    'title' => $title !== '' ? $title : null,
]);

json_out(['ok' => true, 'bookmarked' => true]);
