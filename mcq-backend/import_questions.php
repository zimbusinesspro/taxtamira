<?php
// Loads ../questions/question-bank.json into MySQL (tables prefixed mcq_).
// Run once from the browser after deploying, then DELETE or protect this file. Upsert by qid.
require __DIR__ . '/db.php';
header('Content-Type: text/plain; charset=utf-8');
$bankFile = __DIR__ . '/../questions/question-bank.json';
if (!file_exists($bankFile)) { die("question-bank.json not found at $bankFile"); }
$bank = json_decode(file_get_contents($bankFile), true);
if (!$bank || empty($bank['questions'])) { die("bank empty or invalid JSON"); }
$pdo = tt_db();

$ls = $pdo->prepare("INSERT INTO mcq_lessons (slug,module,title,question_count) VALUES (?,?,?,?)
  ON DUPLICATE KEY UPDATE module=VALUES(module), title=VALUES(title), question_count=VALUES(question_count)");
foreach (($bank['lessons'] ?? []) as $L) { $ls->execute([$L['slug'],$L['module'],$L['title'],$L['count']]); }

$qs = $pdo->prepare("INSERT INTO mcq_questions
  (qid,qref,lesson_slug,module,difficulty,qtype,stem,opt_a,opt_b,opt_c,correct,explanation,source_ref,tags)
  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  ON DUPLICATE KEY UPDATE qref=VALUES(qref),lesson_slug=VALUES(lesson_slug),module=VALUES(module),
   difficulty=VALUES(difficulty),qtype=VALUES(qtype),stem=VALUES(stem),opt_a=VALUES(opt_a),
   opt_b=VALUES(opt_b),opt_c=VALUES(opt_c),correct=VALUES(correct),explanation=VALUES(explanation),
   source_ref=VALUES(source_ref),tags=VALUES(tags)");
$n=0;
foreach ($bank['questions'] as $q) {
  $qs->execute([$q['qid'],$q['qref'],$q['lesson_slug'],$q['module'],$q['difficulty'],$q['type'],
    $q['stem'],$q['options']['A'],$q['options']['B'],$q['options']['C'],
    $q['correct'],$q['explanation'],$q['source_ref'],implode(',', $q['tags'] ?? [])]); $n++;
}
echo "Imported/updated: ".count($bank['lessons'] ?? [])." lessons, $n questions into mcq_ tables.\n";
echo "Next global ID: TT-".str_pad((string)($bank['next_id'] ?? 0),6,'0',STR_PAD_LEFT)."\n";
echo "Now DELETE or password-protect this file.\n";
