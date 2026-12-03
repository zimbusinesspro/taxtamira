<?php
/**
 * GET /google-signin/google-callback.php?code=...&state=...
 *
 * Google redirects the user here after they consent at accounts.google.com.
 * We:
 *   1. Verify ?state matches the signed cookie we wrote in google-start.php.
 *   2. POST the ?code to Google's token endpoint, getting back an ID token.
 *   3. Verify the ID token's claims via Google's tokeninfo endpoint
 *      (issuer, audience, expiry, nonce).
 *   4. Look up the user by Google sub or email:
 *        - If a row exists with this google_id → log them in.
 *        - Else if a row exists with this email → link google_id to it.
 *        - Else create a new user row.
 *   5. Open a server-side session (sessions table) and set the same
 *      tt_session cookie that login.php uses.
 *   6. Redirect to the 'next' path we stashed.
 *
 * UPLOAD LOCATION on the server: /public_html/google-signin/google-callback.php
 */

declare(strict_types=1);

ini_set('display_errors', '0');
error_reporting(E_ALL);

require_once __DIR__ . '/../db.php';

$cfgFile = __DIR__ . '/google-oauth-config.php';
if (!is_file($cfgFile)) server_error('Google sign-in is not configured.');
$g = require $cfgFile;

// ── 1) Pull state + code from the URL and verify the cookie ───────────────
$code     = (string)($_GET['code']  ?? '');
$state    = (string)($_GET['state'] ?? '');
$cookie   = (string)($_COOKIE['tt_oauth_state'] ?? '');
$oauthErr = (string)($_GET['error'] ?? '');

if ($oauthErr !== '') redirect_with_error('Google sign-in was cancelled or denied.');
if ($code === '' || $state === '' || $cookie === '') {
    redirect_with_error('Google sign-in returned an incomplete response.');
}

[$payload64, $sig] = array_pad(explode('.', $cookie, 2), 2, '');
$payloadJson = (string)base64_decode($payload64, true);
if ($payloadJson === '') redirect_with_error('Session expired. Please try again.');

global $CONFIG;
$signingKey = $CONFIG['session']['cookie_name'] . '|' . ($CONFIG['db']['password'] ?? '');
$expected   = hash_hmac('sha256', $payloadJson, $signingKey);
if (!hash_equals($expected, $sig)) {
    redirect_with_error('Session check failed. Please try again.');
}

$packed = json_decode($payloadJson, true);
if (!is_array($packed) || ($packed['exp'] ?? 0) < time()) {
    redirect_with_error('Session expired. Please try again.');
}
if (!hash_equals((string)$packed['state'], $state)) {
    redirect_with_error('State mismatch. Please try again.');
}

$expectedNonce = (string)$packed['nonce'];
$nextPath      = (string)($packed['next'] ?? '/dashboard.html');
if ($nextPath === '' || $nextPath[0] !== '/' || strpos($nextPath, '//') === 0) {
    $nextPath = '/dashboard.html';
}

// Clear the OAuth-state cookie now — it's been spent.
setcookie('tt_oauth_state', '', [
    'expires'  => time() - 3600,
    'path'     => '/google-signin/',
    'secure'   => true,
    'httponly' => true,
    'samesite' => 'Lax',
]);

// ── 2) Exchange the auth code for tokens ──────────────────────────────────
$tokenResp = http_post('https://oauth2.googleapis.com/token', [
    'code'          => $code,
    'client_id'     => $g['client_id'],
    'client_secret' => $g['client_secret'],
    'redirect_uri'  => $g['redirect_uri'],
    'grant_type'    => 'authorization_code',
]);

if ($tokenResp === null) redirect_with_error('Could not reach Google to exchange code.');
$token = json_decode($tokenResp, true);
if (!is_array($token) || empty($token['id_token'])) {
    redirect_with_error('Google did not return an ID token.');
}

// ── 3) Verify the ID token via tokeninfo ──────────────────────────────────
$tiUrl   = 'https://oauth2.googleapis.com/tokeninfo?id_token=' . urlencode($token['id_token']);
$tiResp  = http_get($tiUrl);
if ($tiResp === null) redirect_with_error('Could not verify ID token with Google.');
$claims  = json_decode($tiResp, true);
if (!is_array($claims)) redirect_with_error('ID token verification failed.');

$issuerOk = in_array(($claims['iss'] ?? ''), ['https://accounts.google.com', 'accounts.google.com'], true);
$audOk    = ($claims['aud'] ?? '') === $g['client_id'];
$expOk    = ((int)($claims['exp'] ?? 0)) > time();
$nonceOk  = isset($claims['nonce']) && hash_equals($expectedNonce, (string)$claims['nonce']);

if (!$issuerOk || !$audOk || !$expOk || !$nonceOk) {
    redirect_with_error('ID token did not pass validation.');
}

$googleSub  = (string)$claims['sub'];
$emailRaw   = (string)($claims['email'] ?? '');
$emailVer   = ($claims['email_verified'] ?? 'false') === true
            || ($claims['email_verified'] ?? '')     === 'true';
$displayNm  = (string)($claims['name']  ?? trim(($claims['given_name'] ?? '') . ' ' . ($claims['family_name'] ?? '')));
$email      = mb_strtolower(trim($emailRaw));

if ($email === '' || !$emailVer) {
    redirect_with_error('Google did not return a verified email address.');
}
if ($displayNm === '') $displayNm = strstr($email, '@', true) ?: $email;
if (mb_strlen($displayNm) > 100) $displayNm = mb_substr($displayNm, 0, 100);

// ── 4) Find or create the user ────────────────────────────────────────────
$pdo = db();

// First, try by google_id (fastest, works for returning Google users).
$row = $pdo->prepare('SELECT id, email, display_name, role, locale, status,
                             email_verified_at, created_at, last_login_at, google_id
                       FROM users WHERE google_id = :gid LIMIT 1');
$row->execute(['gid' => $googleSub]);
$user = $row->fetch();

if (!$user) {
    // Then try by email — links the Google identity to an existing local account.
    $row = $pdo->prepare('SELECT id, email, display_name, role, locale, status,
                                 email_verified_at, created_at, last_login_at, google_id
                           FROM users WHERE email = :email LIMIT 1');
    $row->execute(['email' => $email]);
    $user = $row->fetch();

    if ($user) {
        // Link this Google account to the existing email-based user.
        $pdo->prepare(
            'UPDATE users
                SET google_id = :gid,
                    email_verified_at = COALESCE(email_verified_at, NOW())
              WHERE id = :id'
        )->execute(['gid' => $googleSub, 'id' => $user['id']]);
        $user['google_id'] = $googleSub;
    } else {
        // Brand-new user — create the row. password_hash is NOT NULL in
        // schema, so we plug in an unguessable random hash that nothing
        // will ever match via password_verify().
        $sentinel = password_hash(bin2hex(random_bytes(32)), PASSWORD_DEFAULT);
        try {
            $pdo->prepare(
                'INSERT INTO users (email, password_hash, display_name, email_verified_at, google_id)
                 VALUES            (:email, :hash, :name, NOW(), :gid)'
            )->execute([
                'email' => $email,
                'hash'  => $sentinel,
                'name'  => $displayNm,
                'gid'   => $googleSub,
            ]);
            $userId = (int)$pdo->lastInsertId();
        } catch (PDOException $e) {
            // Race condition: someone signed up with the same email between
            // our SELECT and INSERT. Re-fetch and link.
            if ($e->errorInfo[1] === 1062) {
                $row = $pdo->prepare('SELECT id FROM users WHERE email = :email LIMIT 1');
                $row->execute(['email' => $email]);
                $userId = (int)$row->fetchColumn();
                if ($userId === 0) server_error('Could not create or recover the account.');
                $pdo->prepare('UPDATE users SET google_id = :gid WHERE id = :id')
                    ->execute(['gid' => $googleSub, 'id' => $userId]);
            } else {
                server_error('Could not create the account.');
            }
        }

        // Re-fetch the freshly-created row so the rest of the flow sees the
        // canonical values (including auto-generated timestamps).
        $row = $pdo->prepare('SELECT id, email, display_name, role, locale, status,
                                     email_verified_at, created_at, last_login_at, google_id
                               FROM users WHERE id = :id LIMIT 1');
        $row->execute(['id' => $userId]);
        $user = $row->fetch();
    }
}

if ($user['status'] !== 'active') {
    redirect_with_error('This account is not active. Contact support.');
}

// ── 5) Open a session (mirrors login.php) ─────────────────────────────────
$lifetime  = (int)$CONFIG['session']['lifetime_seconds'];
$sid       = bin2hex(random_bytes(32));
$expiresAt = time() + $lifetime;

$pdo->prepare(
    'INSERT INTO sessions (id, user_id, ip_address, user_agent, expires_at)
     VALUES               (:id, :user, :ip, :ua, FROM_UNIXTIME(:expires))'
)->execute([
    'id'      => $sid,
    'user'    => $user['id'],
    'ip'      => substr((string)($_SERVER['REMOTE_ADDR']     ?? ''), 0, 45),
    'ua'      => substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 500),
    'expires' => $expiresAt,
]);

$pdo->prepare('UPDATE users SET last_login_at = NOW() WHERE id = :id')
    ->execute(['id' => $user['id']]);

set_session_cookie($sid, $expiresAt);

// ── 6) Send the browser to the post-login page ────────────────────────────
header('Location: ' . $nextPath, true, 302);
exit;

// ─────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────

/** Bounce back to /sign-in.html with an error= query param. */
function redirect_with_error(string $msg): never {
    $u = '/sign-in.html?error=' . urlencode($msg);
    header('Location: ' . $u, true, 302);
    exit;
}

/** POST application/x-www-form-urlencoded; return raw body or null on failure. */
function http_post(string $url, array $fields): ?string {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => http_build_query($fields),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 8,
        CURLOPT_HTTPHEADER     => ['Content-Type: application/x-www-form-urlencoded', 'Accept: application/json'],
    ]);
    $body = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return ($body !== false && $code >= 200 && $code < 300) ? $body : null;
}

/** GET; return raw body or null on failure. */
function http_get(string $url): ?string {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 8,
        CURLOPT_HTTPHEADER     => ['Accept: application/json'],
    ]);
    $body = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return ($body !== false && $code >= 200 && $code < 300) ? $body : null;
}
