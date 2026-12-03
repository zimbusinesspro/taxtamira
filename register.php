<?php
/**
 * POST /register.php
 *
 * Body (JSON or form-urlencoded):
 *   email         — required, valid email
 *   password      — required, min 8 chars
 *   display_name  — required, 2–100 chars
 *
 * On success: returns 201 + the new user (no password) and sets a session
 * cookie so the user is logged in immediately.
 * On email already in use: returns 409.
 */

declare(strict_types=1);
require_once __DIR__ . '/db.php';

require_post();
$in = json_in();

$email        = trim((string)($in['email']        ?? ''));
$password     =       (string)($in['password']    ?? '');
$display_name = trim((string)($in['display_name'] ?? ''));

// ── Validation ─────────────────────────────────────────────────────────────
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL))
    bad_request('A valid email address is required.');
if (mb_strlen($email) > 255)
    bad_request('Email is too long.');
if (mb_strlen($password) < 8)
    bad_request('Password must be at least 8 characters.');
if (mb_strlen($password) > 200)
    bad_request('Password is too long.');
if (mb_strlen($display_name) < 2 || mb_strlen($display_name) > 100)
    bad_request('Display name must be between 2 and 100 characters.');

$email = mb_strtolower($email);

// ── Insert user ────────────────────────────────────────────────────────────
$hash = password_hash($password, PASSWORD_DEFAULT);
if ($hash === false) server_error('Could not hash password.');

try {
    $stmt = db()->prepare(
        'INSERT INTO users (email, password_hash, display_name)
         VALUES            (:email, :hash, :display_name)'
    );
    $stmt->execute([
        'email'        => $email,
        'hash'         => $hash,
        'display_name' => $display_name,
    ]);
    $userId = (int)db()->lastInsertId();
} catch (PDOException $e) {
    // 1062 = duplicate entry on unique index (email).
    if ($e->errorInfo[1] === 1062) json_out(['error' => 'That email is already registered.'], 409);
    server_error('Could not create the account.');
}

// ── Open a session so the user is logged in immediately ────────────────────
global $CONFIG;
$token     = bin2hex(random_bytes(32));   // 64-char hex
$lifetime  = (int)$CONFIG['session']['lifetime_seconds'];
$expiresAt = time() + $lifetime;

db()->prepare(
    'INSERT INTO sessions (id, user_id, ip_address, user_agent, expires_at)
     VALUES               (:id, :user, :ip, :ua, FROM_UNIXTIME(:expires))'
)->execute([
    'id'      => $token,
    'user'    => $userId,
    'ip'      => substr((string)($_SERVER['REMOTE_ADDR']     ?? ''), 0, 45),
    'ua'      => substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 500),
    'expires' => $expiresAt,
]);

db()->prepare('UPDATE users SET last_login_at = NOW() WHERE id = :id')
    ->execute(['id' => $userId]);

set_session_cookie($token, $expiresAt);

// ── Return the new user (without sensitive fields) ─────────────────────────
$row = db()->prepare(
    'SELECT id, email, display_name, role, locale, status,
            email_verified_at, created_at, last_login_at
       FROM users WHERE id = :id'
);
$row->execute(['id' => $userId]);
json_out(['user' => $row->fetch()], 201);
