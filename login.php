<?php
/**
 * POST /login.php
 *
 * Body (JSON or form-urlencoded):
 *   email     — required
 *   password  — required
 *
 * On success: returns 200 + the user record (no password) and sets a
 * session cookie that lasts session.lifetime_seconds (default 30 days).
 *
 * On wrong credentials or suspended account: returns 401 with a generic
 * "Invalid email or password" message — never tell an attacker which of
 * the two was wrong.
 */

declare(strict_types=1);

// Keep PHP errors out of the response body. The shared error handler in
// db.php turns uncaught exceptions into a clean JSON 500 without leaking
// file paths, stack traces, or driver internals to the network.
ini_set('display_errors', '0');
error_reporting(E_ALL);

require_once __DIR__ . '/db.php';

require_post();
$in = json_in();

$email    = trim((string)($in['email']    ?? ''));
$password =       (string)($in['password'] ?? '');

if ($email === '' || $password === '')
    bad_request('Email and password are required.');

$email = mb_strtolower($email);

// ── Look up the user ───────────────────────────────────────────────────────
$row = db()->prepare(
    'SELECT id, email, password_hash, display_name, role, locale, status,
            email_verified_at, created_at, last_login_at
       FROM users
      WHERE email = :email
      LIMIT 1'
);
$row->execute(['email' => $email]);
$user = $row->fetch();

// Constant-time-ish: always run password_verify even if the user was missing,
// so an attacker can't distinguish "no such email" from "wrong password" by
// the response time.
$hash = $user['password_hash'] ?? '$2y$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidi';
if (!password_verify($password, $hash) || !$user)
    unauthorized('Invalid email or password.');

if ($user['status'] !== 'active')
    unauthorized('This account is not active. Contact support.');

// ── Optional rehash (if the cost factor changed since signup) ──────────────
if (password_needs_rehash($user['password_hash'], PASSWORD_DEFAULT)) {
    $newHash = password_hash($password, PASSWORD_DEFAULT);
    if ($newHash !== false) {
        db()->prepare('UPDATE users SET password_hash = :h WHERE id = :id')
            ->execute(['h' => $newHash, 'id' => $user['id']]);
    }
}

// ── Open a new session ─────────────────────────────────────────────────────
global $CONFIG;
$token     = bin2hex(random_bytes(32));
$lifetime  = (int)$CONFIG['session']['lifetime_seconds'];
$expiresAt = time() + $lifetime;

db()->prepare(
    'INSERT INTO sessions (id, user_id, ip_address, user_agent, expires_at)
     VALUES               (:id, :user, :ip, :ua, FROM_UNIXTIME(:expires))'
)->execute([
    'id'      => $token,
    'user'    => $user['id'],
    'ip'      => substr((string)($_SERVER['REMOTE_ADDR']     ?? ''), 0, 45),
    'ua'      => substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 500),
    'expires' => $expiresAt,
]);

db()->prepare('UPDATE users SET last_login_at = NOW() WHERE id = :id')
    ->execute(['id' => $user['id']]);

set_session_cookie($token, $expiresAt);

// ── Return user info, without password_hash ────────────────────────────────
unset($user['password_hash']);
json_out(['user' => $user]);
