<?php
require __DIR__ . '/db.php';
tt_cors();
$pdo = tt_db();
$action = $_GET['action'] ?? '';

try {
  if ($action === 'lessons') {
    $rows = $pdo->query("SELECT slug,module,title,question_count FROM mcq_lessons ORDER BY module,title")->fetchAll();
    echo json_encode(['lessons'=>$rows]); exit;
  }

  if ($action === 'questions') {
    $lesson = $_GET['lesson'] ?? '';
    $diff   = $_GET['difficulty'] ?? 'all';
    $withAns = ($_GET['withAnswers'] ?? '0') === '1';
    $sql = "SELECT qid,qref,lesson_slug,module,difficulty,qtype,stem,opt_a,opt_b,opt_c"
         . ($withAns ? ",correct,explanation,source_ref" : "") . " FROM mcq_questions WHERE 1=1";
    $args = [];
    if ($lesson !== '') { $sql .= " AND lesson_slug=?"; $args[]=$lesson; }
    if ($diff !== 'all' && $diff !== '') { $sql .= " AND difficulty=?"; $args[]=$diff; }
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
    echo json_encode(['count'=>count($out),'questions'=>$out]); exit;
  }

  if ($action === 'submit' && $_SERVER['REQUEST_METHOD']==='POST') {
    $body = json_decode(file_get_contents('php://input'), true);
    if (!$body || empty($body['answers'])) { http_response_code(400); echo json_encode(['error'=>'answers required']); exit; }
    $lesson = $body['lesson'] ?? '';
    $diff   = $body['difficulty'] ?? 'all';
    // optional user
    $userId = null;
    if (!empty($body['email'])) {
      $u = $pdo->prepare("INSERT INTO mcq_users (name,email) VALUES (?,?) ON DUPLICATE KEY UPDATE name=COALESCE(VALUES(name),name), id=LAST_INSERT_ID(id)");
      $u->execute([$body['name'] ?? null, $body['email']]); $userId = (int)$pdo->lastInsertId();
    }
    // grade
    $qids = array_map(fn($a)=>(int)$a['qid'], $body['answers']);
    $in = implode(',', array_fill(0, count($qids), '?'));
    $st = $pdo->prepare("SELECT qid,correct,explanation,source_ref FROM mcq_questions WHERE qid IN ($in)");
    $st->execute($qids);
    $key = [];
    foreach ($st->fetchAll() as $r) { $key[(int)$r['qid']] = $r; }
    $total = count($body['answers']); $correct = 0; $detail = [];
    $pdo->beginTransaction();
    $att = $pdo->prepare("INSERT INTO mcq_attempts (user_id,lesson_slug,difficulty,total,correct,score_pct,finished_at) VALUES (?,?,?,?,0,0,NOW())");
    $att->execute([$userId,$lesson,$diff,$total]); $attemptId=(int)$pdo->lastInsertId();
    $insA = $pdo->prepare("INSERT INTO mcq_answers (attempt_id,qid,chosen,is_correct) VALUES (?,?,?,?)");
    foreach ($body['answers'] as $a) {
      $qid=(int)$a['qid']; $chosen=strtoupper(substr($a['chosen']??'',0,1));
      $ok = isset($key[$qid]) && $chosen===$key[$qid]['correct']; if($ok)$correct++;
      $insA->execute([$attemptId,$qid,$chosen,$ok?1:0]);
      $detail[] = ['qid'=>$qid,'chosen'=>$chosen,'correct'=>$key[$qid]['correct']??null,
                   'is_correct'=>$ok,'explanation'=>$key[$qid]['explanation']??null,'source_ref'=>$key[$qid]['source_ref']??null];
    }
    $pct = $total ? round(100*$correct/$total,2) : 0;
    $pdo->prepare("UPDATE mcq_attempts SET correct=?,score_pct=? WHERE id=?")->execute([$correct,$pct,$attemptId]);
    $pdo->commit();
    echo json_encode(['attempt_id'=>$attemptId,'total'=>$total,'correct'=>$correct,'score_pct'=>$pct,'detail'=>$detail]); exit;
  }

  if ($action === 'analytics') {
    $tot = $pdo->query("SELECT (SELECT COUNT(*) FROM mcq_lessons) lessons,(SELECT COUNT(*) FROM mcq_questions) questions,(SELECT COUNT(*) FROM mcq_attempts) attempts,(SELECT ROUND(AVG(score_pct),1) FROM mcq_attempts) avg_score")->fetch();
    $byLesson = $pdo->query("SELECT l.slug,l.title,l.module,l.question_count,
        COUNT(a.id) attempts, ROUND(AVG(a.score_pct),1) avg_score
      FROM mcq_lessons l LEFT JOIN mcq_attempts a ON a.lesson_slug=l.slug
      GROUP BY l.slug,l.title,l.module,l.question_count ORDER BY attempts DESC")->fetchAll();
    $recent = $pdo->query("SELECT a.id,a.lesson_slug,a.difficulty,a.total,a.correct,a.score_pct,a.finished_at,u.email
      FROM mcq_attempts a LEFT JOIN mcq_users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT 25")->fetchAll();
    echo json_encode(['totals'=>$tot,'by_lesson'=>$byLesson,'recent'=>$recent]); exit;
  }

  http_response_code(404); echo json_encode(['error'=>'unknown action','actions'=>['lessons','questions','submit','analytics']]);
} catch (Throwable $e) {
  http_response_code(500); echo json_encode(['error'=>'server error','detail'=>$e->getMessage()]);
}
