<?php
/**
 * /mcq-api.php — TaxTami MCQ API (session-aware).
 * Reuses the site's db.php helpers (db(), current_user(), json_out, json_in, require_post)
 * so attempts are tied to the EXISTING logged-in user. Same origin => no CORS needed.
 *
 *   GET  /mcq-api.php?action=lessons
 *   GET  /mcq-api.php?action=questions&lesson=<slug>&difficulty=all|easy|medium|hard
 *   GET  /mcq-api.php?action=grade&qid=<id>&chosen=A|B|C   (single-question reveal, no attempt row)
 *   POST /mcq-api.php?action=submit   body:{lesson,difficulty,answers:[{qid,chosen}]}
 *   GET  /mcq-api.php?action=analytics            (admin/author only)
 */
declare(strict_types=1);
require_once __DIR__ . '/db.php';

$action = $_GET['action'] ?? '';
$pdo = db();

if ($action === 'lessons') {
    $rows = $pdo->query("SELECT slug,module,title,question_count FROM mcq_lessons ORDER BY module,title")->fetchAll();
    json_out(['lessons' => $rows]);
}

if ($action === 'questions') {
    $lesson = (string)($_GET['lesson'] ?? '');
    $diff   = (string)($_GET['difficulty'] ?? 'all');
    $withAns = (($_GET['withAnswers'] ?? '0') === '1');
    $cols = "qid,qref,lesson_slug,module,difficulty,qtype,stem,opt_a,opt_b,opt_c"
          . ($withAns ? ",correct,explanation,source_ref" : "");
    $sql = "SELECT $cols FROM mcq_questions WHERE 1=1"; $args = [];
    if ($lesson !== '') { $sql .= " AND lesson_slug=?"; $args[] = $lesson; }
    if ($diff !== 'all' && $diff !== '') { $sql .= " AND difficulty=?"; $args[] = $diff; }
    $sql .= " ORDER BY qid";
    $st = $pdo->prepare($sql); $st->execute($args);
    $out = [];
    foreach ($st->fetchAll() as $r) {
        $q = ['qid'=>(int)$r['qid'],'qref'=>$r['qref'],'lesson_slug'=>$r['lesson_slug'],'module'=>$r['module'],
              'difficulty'=>$r['difficulty'],'type'=>$r['qtype'],'stem'=>$r['stem'],
              'options'=>['A'=>$r['opt_a'],'B'=>$r['opt_b'],'C'=>$r['opt_c']]];
        if ($withAns) { $q['correct']=$r['correct']; $q['explanation']=$r['explanation']; $q['source_ref']=$r['source_ref']; }
        $out[] = $q;
    }
    json_out(['count'=>count($out),'questions'=>$out]);
}

if ($action === 'grade') {
    // Grade a SINGLE answer for instant in-lesson reveal. Does NOT write an attempt
    // (the widget records one attempt via 'submit' when the whole lesson is finished).
    $qid    = (int)($_GET['qid'] ?? ($_POST['qid'] ?? 0));
    $chosen = strtoupper(substr((string)($_GET['chosen'] ?? ($_POST['chosen'] ?? '')),0,1));
    if (!$qid) bad_request('qid required');
    $st = $pdo->prepare("SELECT qid,correct,explanation,source_ref FROM mcq_questions WHERE qid=?");
    $st->execute([$qid]); $r = $st->fetch();
    if (!$r) json_out(['error'=>'unknown qid'],404);
    $ok = $chosen !== '' && $chosen === $r['correct'];
    json_out(['qid'=>$qid,'chosen'=>$chosen,'correct'=>$r['correct'],'is_correct'=>$ok,
              'explanation'=>$r['explanation'],'source_ref'=>$r['source_ref']]);
}

if ($action === 'submit') {
    require_post();
    $in = json_in();
    if (empty($in['answers']) || !is_array($in['answers'])) bad_request('answers required');
    $u = current_user();                       // tie to existing site login (null if anonymous)
    $uid = $u ? (int)$u['id'] : null;
    $lesson = (string)($in['lesson'] ?? '');
    $diff   = (string)($in['difficulty'] ?? 'all');
    $qids = array_map(fn($a)=>(int)$a['qid'], $in['answers']);
    if (!$qids) bad_request('no answers');
    $ph = implode(',', array_fill(0,count($qids),'?'));
    $st = $pdo->prepare("SELECT qid,correct,explanation,source_ref FROM mcq_questions WHERE qid IN ($ph)");
    $st->execute($qids);
    $key = []; foreach ($st->fetchAll() as $r) $key[(int)$r['qid']] = $r;
    $total = count($in['answers']); $correct = 0; $detail = [];
    $pdo->beginTransaction();
    $att = $pdo->prepare("INSERT INTO mcq_attempts (user_id,lesson_slug,difficulty,total,correct,score_pct,finished_at) VALUES (?,?,?,?,0,0,NOW())");
    $att->execute([$uid,$lesson,$diff,$total]); $aid = (int)$pdo->lastInsertId();
    $insA = $pdo->prepare("INSERT INTO mcq_answers (attempt_id,qid,chosen,is_correct) VALUES (?,?,?,?)");
    foreach ($in['answers'] as $a) {
        $qid=(int)$a['qid']; $chosen=strtoupper(substr((string)($a['chosen']??''),0,1));
        $ok = isset($key[$qid]) && $chosen===$key[$qid]['correct']; if($ok)$correct++;
        $insA->execute([$aid,$qid,$chosen,$ok?1:0]);
        $detail[] = ['qid'=>$qid,'chosen'=>$chosen,'correct'=>$key[$qid]['correct']??null,'is_correct'=>$ok,
                     'explanation'=>$key[$qid]['explanation']??null,'source_ref'=>$key[$qid]['source_ref']??null];
    }
    $pct = $total ? round(100*$correct/$total,2) : 0;
    $pdo->prepare("UPDATE mcq_attempts SET correct=?,score_pct=? WHERE id=?")->execute([$correct,$pct,$aid]);
    $pdo->commit();
    json_out(['attempt_id'=>$aid,'user'=>($u['display_name'] ?? null),'total'=>$total,'correct'=>$correct,'score_pct'=>$pct,'detail'=>$detail]);
}

if ($action === 'analytics') {
    $u = require_login();
    if (!in_array(($u['role'] ?? ''), ['admin','author'], true)) json_out(['error'=>'forbidden'],403);
    $tot = $pdo->query("SELECT (SELECT COUNT(*) FROM mcq_lessons) lessons,(SELECT COUNT(*) FROM mcq_questions) questions,(SELECT COUNT(*) FROM mcq_attempts) attempts,(SELECT ROUND(AVG(score_pct),1) FROM mcq_attempts) avg_score")->fetch();
    $byLesson = $pdo->query("SELECT l.slug,l.title,l.module,l.question_count,COUNT(a.id) attempts,ROUND(AVG(a.score_pct),1) avg_score
        FROM mcq_lessons l LEFT JOIN mcq_attempts a ON a.lesson_slug=l.slug
        GROUP BY l.slug,l.title,l.module,l.question_count ORDER BY attempts DESC")->fetchAll();
    $recent = $pdo->query("SELECT a.id,a.lesson_slug,a.difficulty,a.total,a.correct,a.score_pct,a.finished_at,u.display_name,u.email
        FROM mcq_attempts a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT 30")->fetchAll();
    json_out(['totals'=>$tot,'by_lesson'=>$byLesson,'recent'=>$recent]);
}

json_out(['error'=>'unknown action','actions'=>['lessons','questions','grade','submit','analytics']],404);
