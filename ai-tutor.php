<?php
/**
 * ai-tutor.php — TaxTami "Ask this lesson" proxy
 *
 * Keeps the Anthropic API key on the SERVER. The browser never sees it.
 * Reads the key from config-ai.php (which you create on the server and which
 * is EXCLUDED from deploy zips — see _clean-excludes.txt).
 *
 * POST JSON:  { "messages": [{role, content}...], "lesson": {"title","context"} }
 * Returns:    { "answer": "..." }  or  { "error": "..." }
 */

header('Content-Type: application/json; charset=utf-8');

// --- Load server-side config (defines ANTHROPIC_API_KEY, optional TT_MODEL) --
$cfg = __DIR__ . '/config-ai.php';
if (!file_exists($cfg)) {
    http_response_code(500);
    echo json_encode(['error' => 'Tutor not configured on the server yet.']);
    exit;
}
require $cfg;
if (!defined('ANTHROPIC_API_KEY') || ANTHROPIC_API_KEY === '' ) {
    http_response_code(500);
    echo json_encode(['error' => 'Missing API key in server config.']);
    exit;
}
$MODEL = defined('TT_MODEL') ? TT_MODEL : 'claude-haiku-4-5-20251001';

// --- Only POST ---------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'POST only.']);
    exit;
}

$raw = file_get_contents('php://input');
if (strlen($raw) > 200000) { http_response_code(413); echo json_encode(['error' => 'Request too large.']); exit; }
$in = json_decode($raw, true);
if (!is_array($in)) { http_response_code(400); echo json_encode(['error' => 'Bad JSON.']); exit; }

$lessonTitle = isset($in['lesson']['title']) ? substr((string)$in['lesson']['title'], 0, 300) : 'this lesson';
$context     = isset($in['lesson']['context']) ? substr((string)$in['lesson']['context'], 0, 14000) : '';
$history     = isset($in['messages']) && is_array($in['messages']) ? $in['messages'] : [];

// Sanitise + cap conversation to the last 10 turns
$messages = [];
foreach (array_slice($history, -10) as $m) {
    $role = (isset($m['role']) && $m['role'] === 'assistant') ? 'assistant' : 'user';
    $content = isset($m['content']) ? substr((string)$m['content'], 0, 4000) : '';
    if ($content !== '') $messages[] = ['role' => $role, 'content' => $content];
}
if (!$messages) { http_response_code(400); echo json_encode(['error' => 'No question provided.']); exit; }

$system =
    "You are TaxTami's study tutor for Zimbabwean taxation. You are helping a learner understand the lesson titled \"$lessonTitle\".\n" .
    "Answer using the LESSON CONTEXT below and well-established Zimbabwean tax principles. " .
    "If the answer is not in the context and you are not confident, say so plainly and suggest where in the lesson to look. " .
    "Be concise and clear, use plain English, and cite the section or case names the lesson uses where relevant. " .
    "This is educational information, not professional tax advice.\n\n" .
    "LESSON CONTEXT:\n" . $context;

$payload = [
    'model'      => $MODEL,
    'max_tokens' => 800,
    'system'     => $system,
    'messages'   => $messages,
];

$ch = curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_TIMEOUT        => 45,
    CURLOPT_HTTPHEADER     => [
        'content-type: application/json',
        'x-api-key: ' . ANTHROPIC_API_KEY,
        'anthropic-version: 2023-06-01',
    ],
    CURLOPT_POSTFIELDS => json_encode($payload),
]);
$resp = curl_exec($ch);
$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$err  = curl_error($ch);
curl_close($ch);

if ($resp === false) { http_response_code(502); echo json_encode(['error' => 'Upstream error: ' . $err]); exit; }
if ($code < 200 || $code >= 300) {
    http_response_code(502);
    echo json_encode(['error' => 'AI service returned status ' . $code . '.']);
    exit;
}

$data = json_decode($resp, true);
$answer = '';
if (isset($data['content']) && is_array($data['content'])) {
    foreach ($data['content'] as $block) {
        if (isset($block['type'], $block['text']) && $block['type'] === 'text') $answer .= $block['text'];
    }
}
if ($answer === '') { http_response_code(502); echo json_encode(['error' => 'Empty response from AI service.']); exit; }

echo json_encode(['answer' => $answer]);
