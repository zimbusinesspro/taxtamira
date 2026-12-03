<?php
/**
 * TaxTami — shared database connector + tiny HTTP/JSON helpers.
 *
 * Every backend endpoint (register.php, login.php, logout.php, me.php,
 * progress endpoints, etc.) starts with `require_once __DIR__ . '/db.php';`
 *
 * Responsibilities:
 *   - Load config.local.php (credentials live there; this file is safe to share)
 *   - Open a single PDO connection (singleton via db())
 *   - Provide minimal helpers: json_in(), json_out(), bad_request(), etc.
 *   - Provide session helpers: current_user(), require_login()
 *
 * Nothing here echoes — pulling this file in from another script is
 * always safe; output starts only when the calling script asks for it.
 */

declare(strict_types=1);

// ──────────────────────────────────────────────────────────────────────────
// 0. Global safety net — turn uncaught errors/exceptions into a generic
//    JSON 500. Real messages go to PHP's error log (Hostinger keeps these
//    under hPanel → Logs), so the developer can still debug, but nothing
//    leaks file paths, SQL text, or driver internals to the network.
// ──────────────────────────────────────────────────────────────────────────
ini_set('display_errors', '0');
error_reporting(E_ALL);

set_exception_handler(function (\Throwable $e): void {
    error_log(
        'taxtami uncaught ' . get_class($e) . ': ' . $e->getMessage()
        . ' at ' . $e->getFile() . ':' . $e->getLine()
    );
    if (!headers_sent()) {
        http_response_code(500);
        header('Content-Type: application/json; charset=utf-8');
        header('X-Content-Type-Options: nosniff');
        header('Cache-Control: no-store');
    }
    echo json_encode(['error' => 'Server error. Please try again.']);
    exit;
});

set_error_handler(function (int $severity, string $message, string $file, int $line): bool {
    // Respect @-suppression and the configured error_reporting bitmask.
    if (!(error_reporting() & $severity)) return false;
    throw new \ErrorException($message, 0, $severity, $file, $line);
});

// ──────────────────────────────────────────────────────────────────────────
// 1. Load credentials
// ──────────────────────────────────────────────────────────────────────────
$CONFIG_PATH = __DIR__ . '/config.local.php';
if (!is_file($CONFIG_PATH)) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Server is not configured: config.local.php missing.']);
    exit;
}
$CONFIG = require $CONFIG_PATH;
if (!is_array($CONFIG) || !isset($CONFIG['db'])) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'config.local.php has the wrong shape.']);
    exit;
}

// ──────────────────────────────────────────────────────────────────────────
// 2. PDO singleton
// ──────────────────────────────────────────────────────────────────────────
function db(): PDO {
    static $pdo = null;
    if ($pdo !== null) return $pdo;
    global $CONFIG;
    $c = $CONFIG['db'];
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=%s',
        $c['host'], (int)$c['port'], $c['name'], $c['charset']
    );
    $pdo = new PDO($dsn, $c['user'], $c['pass'], [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
        PDO::ATTR_TIMEOUT            => 5,
    ]);
    return $pdo;
}

// ──────────────────────────────────────────────────────────────────────────
// 3. HTTP / JSON helpers
// ──────────────────────────────────────────────────────────────────────────
/** Read JSON body from the request. Returns array (or empty array if none). */
function json_in(): array {
    $raw = file_get_contents('php://input') ?: '';
    if ($raw === '') {
        // Fall back to form fields if the client posted form-urlencoded.
        return $_POST ?? [];
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

/** Write a JSON response with the given status and array, then exit. */
function json_out(array $body, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    header('Cache-Control: no-store');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function bad_request(string $msg): never        { json_out(['error' => $msg], 400); }
function unauthorized(string $msg = 'Not authenticated'): never { json_out(['error' => $msg], 401); }
function not_found(string $msg = 'Not found'): never            { json_out(['error' => $msg], 404); }
function server_error(string $msg = 'Server error'): never      { json_out(['error' => $msg], 500); }

/** Require POST method, otherwise reject with 405. */
function require_post(): void {
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        json_out(['error' => 'Method not allowed'], 405);
    }
}

// ──────────────────────────────────────────────────────────────────────────
// 4. Session helpers
// ──────────────────────────────────────────────────────────────────────────
/** Read the session-id cookie value (string|null). */
function session_cookie_value(): ?string {
    global $CONFIG;
    $name = $CONFIG['session']['cookie_name'];
    $v = $_COOKIE[$name] ?? null;
    if (!is_string($v) || !preg_match('/^[a-f0-9]{64}$/', $v)) return null;
    return $v;
}

/** Set the session-id cookie on the response. */
function set_session_cookie(string $token, int $expiresAt): void {
    global $CONFIG;
    $cfg = $CONFIG['session'];
    setcookie($cfg['cookie_name'], $token, [
        'expires'  => $expiresAt,
        'path'     => '/',
        'secure'   => (bool)$cfg['cookie_secure'],
        'httponly' => true,
        'samesite' => $cfg['cookie_samesite'],
    ]);
}

/** Clear the session-id cookie on the response. */
function clear_session_cookie(): void {
    global $CONFIG;
    $cfg = $CONFIG['session'];
    setcookie($cfg['cookie_name'], '', [
        'expires'  => time() - 3600,
        'path'     => '/',
        'secure'   => (bool)$cfg['cookie_secure'],
        'httponly' => true,
        'samesite' => $cfg['cookie_samesite'],
    ]);
}

/**
 * Return the currently-logged-in user (array) or null.
 * Updates last_active_at on the session and last_seen_at on the user.
 */
function current_user(): ?array {
    $token = session_cookie_value();
    if ($token === null) return null;

    $row = db()->prepare(
        'SELECT u.id, u.email, u.display_name, u.role, u.locale, u.status,
                u.email_verified_at, u.last_login_at,
                s.expires_at
           FROM sessions s
           JOIN users    u ON u.id = s.user_id
          WHERE s.id = :id
            AND s.expires_at > NOW()
            AND u.status = "active"
          LIMIT 1'
    );
    $row->execute(['id' => $token]);
    $r = $row->fetch();
    if (!$r) return null;

    // Touch session + user. Cheap enough to do on every authenticated request.
    db()->prepare('UPDATE sessions SET last_active_at = NOW() WHERE id = :id')
        ->execute(['id' => $token]);
    db()->prepare('UPDATE users    SET last_seen_at   = NOW() WHERE id = :id')
        ->execute(['id' => $r['id']]);
    return $r;
}

/** Require a logged-in user, or reject the request with 401. */
function require_login(): array {
    $u = current_user();
    if ($u === null) unauthorized();
    return $u;
}
