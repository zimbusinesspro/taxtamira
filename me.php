<?php
/**
 * GET /me.php
 *
 * Returns the currently-logged-in user, or { user: null } when not logged in.
 *
 * The client calls this on page load to decide what to render — Sign In
 * button vs. Dashboard, "Hi Tapiwa" vs. "Hi there", etc. Returns 200 in both
 * cases so the client doesn't have to interpret a 401 as a normal state.
 */

declare(strict_types=1);
require_once __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    json_out(['error' => 'Method not allowed'], 405);
}

$u = current_user();
json_out(['user' => $u]);  // null if anonymous
