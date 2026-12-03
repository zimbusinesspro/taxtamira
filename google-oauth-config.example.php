<?php
/**
 * TaxTami — Google OAuth credentials.
 *
 * COPY THIS FILE to /public_html/google-signin/google-oauth-config.php
 * (without the .example) on the server, and fill in CLIENT_ID and
 * CLIENT_SECRET from your Google Cloud Console OAuth 2.0 Client.
 *
 * DO NOT commit the real file to git. The .gitignore already excludes
 * config.local.php; add google-oauth-config.php to the same ignore rules.
 *
 * HOW TO GET THE CREDENTIALS
 *   1. https://console.cloud.google.com/ → pick or create a project
 *   2. APIs & Services → OAuth consent screen
 *        Type: External   Publishing status: Testing (or Production once verified)
 *        Add scopes: openid, email, profile
 *        Add test users (your own gmail) while still in Testing mode
 *   3. APIs & Services → Credentials → Create Credentials → OAuth client ID
 *        Application type: Web application
 *        Name: TaxTami sign-in
 *        Authorized JavaScript origins:
 *          https://www.taxtami.com
 *          https://taxtami.com
 *        Authorized redirect URIs:
 *          https://www.taxtami.com/google-signin/google-callback.php
 *   4. Copy the Client ID and Client secret into the constants below.
 *
 * SECURITY NOTES
 *   - The Client Secret must never be exposed to the browser. It only
 *     lives in this PHP file on the server.
 *   - Rotate the secret in Google Cloud Console whenever you suspect leakage.
 */

return [
    // From the OAuth 2.0 Client ID card in Google Cloud Console.
    'client_id'     => 'PASTE-YOUR-CLIENT-ID-HERE.apps.googleusercontent.com',
    'client_secret' => 'PASTE-YOUR-CLIENT-SECRET-HERE',

    // Where Google should send the user back after they consent. This MUST
    // exactly match one of the "Authorized redirect URIs" in the OAuth client
    // configuration in Google Cloud Console, character-for-character.
    'redirect_uri'  => 'https://www.taxtami.com/google-signin/google-callback.php',

    // Scopes we request. openid is required for an ID token; email + profile
    // give us the user's email address and display name.
    'scopes'        => ['openid', 'email', 'profile'],

    // Where to send the user after a successful sign-in. Can be overridden
    // per-request via the ?next= query parameter on /google-signin/google-start.php
    // (but only if the value is a same-origin path that starts with "/").
    'default_post_login' => '/dashboard.html',
];
