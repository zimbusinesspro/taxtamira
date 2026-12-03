<?php
/**
 * POST /logout.php
 *
 * No body required. Deletes the current session row from the database
 * (server-side revocation, so the cookie can never be replayed) and
 * clears the session cookie on the client.
 *
 * Always returns 200, even if there was no session — so a stale cookie
 * doesn't cause an annoying error on the client.
 */

declare(strict_types=1);
require_once __DIR__ . '/db.php';

require_post();

$token = session_cookie_value();
if ($token !== null) {
    db()->prepare('DELETE FROM sessions WHERE id = :id')
        ->execute(['id' => $token]);
}

clear_session_cookie();
json_out(['ok' => true]);
