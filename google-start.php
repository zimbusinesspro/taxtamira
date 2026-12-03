<?php
/**
 * GET /google-signin/google-start.php?next=/dashboard.html
 *
 * Begins the Google OAuth 2.0 authorization-code flow:
 *   1. Mint random state + nonce values for CSRF / replay protection.
 *   2. Stash them in a short-lived, HttpOnly, SameSite=Lax cookie.
 *   3. Redirect the user to Google's authorization endpoint.
 *
 * The browser comes back to /google-signin/google-callback.php with a
 * ?code=... + ?state=... pair, which the callback verifies and exchanges
 * for an ID token.
 *
 * UPLOAD LOCATION on the server: /public_html/google-signin/google-start.php
 */

declare(strict_types=1);

ini_set('display_errors', '0');
error_reporting(E_ALL);

// We use the same db.php helpers (json_out, server_error) so error responses
// look consistent with the rest of the auth surface.
require_once __DIR__ . '/../db.php';

$cfgFile = __DIR__ . '/google-oauth-config.php';
if (!is_file($cfgFile)) {
    server_error('Google sign-in is not configured. Missing google-oauth-config.php on the server.');
}
$g = require $cfgFile;
if (!is_array($g) || empty($g['client_id']) || empty($g['redirect_uri'])) {
    server_error('Google sign-in is misconfigured. Check google-oauth-config.php.');
}
if (strpos($g['client_id'], 'PASTE-YOUR') === 0) {
    server_error('Google sign-in placeholders not filled in. Edit google-oauth-config.php.');
}

// ── Mint state + nonce ────────────────────────────────────────────────────
// "state" is the CSRF token: we hand it to Google and they hand it back to
// us, so we know the callback wasn't forged.
// "nonce" is included inside the ID token Google later signs, so we can
// detect replay attacks.
$state = bin2hex(random_bytes(16));
$nonce = bin2hex(random_bytes(16));

// Optional ?next=/some-path — only honour same-origin paths starting with "/"
$next = (string)($_GET['next'] ?? '');
if ($next === '' || $next[0] !== '/' || strpos($next, '//') === 0) {
    $next = $g['default_post_login'] ?? '/dashboard.html';
}

// Pack state, nonce, and next into a single signed, short-lived cookie.
// We sign with a server-side secret so the browser can't tamper with it.
global $CONFIG;
$signingKey = $CONFIG['session']['cookie_name'] . '|' . ($CONFIG['db']['password'] ?? '');
$payload    = json_encode([
    'state' => $state,
    'nonce' => $nonce,
    'next'  => $next,
    'exp'   => time() + 600,   // 10 minutes is plenty for an OAuth hop
]);
$sig        = hash_hmac('sha256', $payload, $signingKey);
$cookieVal  = base64_encode($payload) . '.' . $sig;

setcookie('tt_oauth_state', $cookieVal, [
    'expires'  => time() + 600,
    'path'     => '/google-signin/',
    'secure'   => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);

// ── Build the authorization URL ───────────────────────────────────────────
$params = [
    'client_id'              => $g['client_id'],
    'redirect_uri'           => $g['redirect_uri'],
    'response_type'          => 'code',
    'scope'                  => implode(' ', $g['scopes'] ?? ['openid', 'email', 'profile']),
    'state'                  => $state,
    'nonce'                  => $nonce,
    'access_type'            => 'online',
    'prompt'                 => 'select_account',
    'include_granted_scopes' => 'true',
];

$url = 'https://accounts.google.com/o/oauth2/v2/auth?' . http_build_query($params);

header('Location: ' . $url, true, 302);
exit;
