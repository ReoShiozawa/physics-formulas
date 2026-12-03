'use strict';
const subjects = {
  mechanics: ['力学', '運動と力、エネルギーの関係', '01'],
  waves: ['波動', '波・音・光の性質', '02'],
  thermodynamics: ['熱力学', '熱とエネルギーのやりとり', '03'],
  electricity: ['電磁気', '電気と磁気のつながり', '04'],
  atomic: ['原子物理', '光と物質のミクロな世界', '05'],
  constants: ['物理定数', '計算に使う値と単位', 'REF']
};
// 単元の導入。公式・例題の本文は index.html に保持する。
const introductions = [
  '時間とともに速度がどう変わるかを考えます。加速度が一定の直線運動で使う公式です。まず正の向きを決めましょう。',
  '物体にはたらく力を図に描き、その合力と加速度を結びつけます。F = ma の F は、1つの力ではなく合力です。',
  '速さと高さの関係を、エネルギーから考えます。力学的エネルギーの保存は、摩擦などによる損失がない場合に使います。',
  '衝突の前後を比べるときに役立ちます。系への外力の力積が無視できるとき、全運動量が保存されます。速度の符号に注意。',
  '速さが一定でも、進む向きが変われば加速度があります。向心力は、中心方向にはたらく合力のことです。',
  '質量をもつ物体どうしが引き合う力を考えます。r は中心間の距離。位置エネルギーは無限遠を基準にします。',
  'つり合いの位置へ戻す力による往復運動です。単振り子の周期の式は、振れ角が十分小さいときの近似です。',
  '1秒間に繰り返す回数が振動数、1回分の長さが波長です。波の速さと、媒質の各点の動きは区別しましょう。',
  '音も波の一種です。ドップラー効果は近づくと高く、遠ざかると低く聞こえます。開管・閉管の式では開口端補正を無視します。',
  '光が曲がる屈折と、波が重なり合う干渉を学びます。角度は境界面の法線から測り、レンズでは距離の符号を確認しましょう。',
  '温度を変えるために必要な熱量を考えます。温度変化と状態変化は別々に計算し、質量の単位を比熱にそろえましょう。',
  '気体の圧力・体積・温度をつなぎます。理想気体を仮定し、温度には絶対温度 K を使います。',
  '受け取った熱が、内部エネルギーと外への仕事に分かれます。ここでは気体が外部にした仕事を正に取ります。',
  '受け取った熱のうち、仕事に変わった割合です。温度を使うカルノー効率の式では絶対温度 K を使います。',
  '電荷にはたらく力を、電場や電位で表します。力・電場の向きと、電荷の正負を分けて考えましょう。',
  '電圧・電流・抵抗の関係を確かめます。直列では電流が共通、並列では各枝の電圧が共通です。',
  'コンデンサーに蓄えられるエネルギーを考えます。電池につないだままか、切り離したかで一定に保たれる量が変わります。',
  '電流や動く電荷が磁場から受ける力を考えます。角度 θ は電流（または速度）と磁場のなす角です。',
  '磁束の変化によって起電力が生まれます。誘導電流の向きは、磁束の変化を妨げる向きです。',
  '周期的に変化する電流を扱います。最大値と実効値を区別し、周波数 f と角周波数 ω = 2πf の対応を確認しましょう。',
  'コイルの巻き数で交流の電圧を変えます。ここに示す電圧・電流の関係は損失のない理想変圧器を仮定します。',
  '光のエネルギーが電子を飛び出させます。光の振動数で光子1個のエネルギーが決まり、仕事関数を超える必要があります。',
  '光子と電子の衝突で波長が変わる現象です。静止した自由電子との散乱を考え、θ は光子の散乱角です。',
  '粒子にも波の性質があります。波長は運動量で決まり、p = mv を使う場合は光速より十分遅い運動を考えます。',
  '電子のエネルギーは飛び飛びの値を取ります。準位の差と、放出・吸収される光子のエネルギーを結びつけます。',
  '原子核の質量とエネルギー、放射性崩壊を扱います。半減期が1回経過するごとに、未崩壊の原子核数は半分になります。',
  '位置と運動量の広がりには量子力学的な制約があります。Δ は単なる測定器の誤差ではなく、量のばらつきを表します。',
  '計算用の代表的な近似値です。問題に指定された値がある場合は、そちらを使いましょう。'
];
const $ = id => document.getElementById(id);
let stored = {};
try { stored = JSON.parse(localStorage.getItem('physics-learning-v1') || '{}') || {}; } catch {}
const saved = new Set(Array.isArray(stored.saved) ? stored.saved : []);
const completed = new Set(Array.isArray(stored.completed) ? stored.completed : []);
let mode = 'learn';
let subject = 'mechanics';
const cards = [...document.querySelectorAll('.formula-card')];
const records = cards.map((card, index) => {
  const category = card.closest('.category').id;
  const ordinal = [...card.parentElement.querySelectorAll('.formula-card')].indexOf(card) + 1;
  const id = `${category}-${ordinal}`;
  card.id = id;
  const heading = card.querySelector('h3');
  const title = heading.textContent;
  const first = card.querySelector('.formula p');
  const preview = first ? `${first.querySelector('strong').textContent}：${first.dataset.expression}` : '主要な定数と単位の早見表';
  const details = document.createElement('details');
  details.className = 'unit';
  const summary = document.createElement('summary');
  const titleWrap = document.createElement('span');
  titleWrap.className = 'unit-title';
  const tag = document.createElement('small');
  tag.textContent = category === 'constants' ? 'REFERENCE' : `${subjects[category][0]} / ${String(ordinal).padStart(2, '0')}`;
  titleWrap.append(tag, heading);
  const previewEl = document.createElement('span');
  previewEl.className = 'formula-preview'; if (first) {
    const math = first.querySelector('math').cloneNode(true);
    math.setAttribute('aria-label', first.dataset.expression);
    previewEl.append(math);
  } else {
    previewEl.textContent = preview;
  }
  const status = document.createElement('span'); status.className = 'unit-status';
  summary.append(titleWrap, previewEl, status);
  const body = document.createElement('div'); body.className = 'unit-body';
  const intro = document.createElement('div'); intro.className = 'intro';
  const introHeading = document.createElement('h4'); introHeading.textContent = '考え方の入り口';
  const introText = document.createElement('p'); introText.textContent = introductions[index];
  intro.append(introHeading, introText); body.append(intro);
  while (card.firstChild) body.append(card.firstChild);
  const actions = document.createElement('div'); actions.className = 'unit-actions';
  const save = document.createElement('button');
  const done = document.createElement('button');
  const link = document.createElement('a'); link.href = `#${id}`; link.textContent = 'この単元へのリンク';
  const next = document.createElement('button'); next.textContent = '次の単元へ';
  const refresh = () => {
    save.textContent = saved.has(id) ? '保存済み' : '復習用に保存';
    save.setAttribute('aria-pressed', String(saved.has(id)));
    done.textContent = completed.has(id) ? '✓ 確認済み' : '確認済みにする';
    done.setAttribute('aria-pressed', String(completed.has(id)));
    status.textContent = completed.has(id) ? '確認済み' : details.open ? '閉じる' : '開く';
  };
  save.addEventListener('click', () => { saved.has(id) ? saved.delete(id) : saved.add(id); refresh(); persist(); render(); });
  done.addEventListener('click', () => { completed.has(id) ? completed.delete(id) : completed.add(id); refresh(); persist(); render(); });
  next.addEventListener('click', () => { const target = records[index + 1]; if (target) location.hash = target.id; });
  const formula = body.querySelector('.formula');
  if (formula) {
    const copy = document.createElement('button'); copy.textContent = '公式をコピー';
    const feedback = document.createElement('span'); feedback.setAttribute('role', 'status');
    copy.addEventListener('click', async () => {
      try { const lines = [...formula.querySelectorAll('p')].map(row =>
        `${row.querySelector('strong').textContent}：${row.dataset.expression}`);
      await navigator.clipboard.writeText(lines.join('\n')); feedback.textContent = 'コピーしました'; }
      catch { feedback.textContent = 'コピーできませんでした。公式を選択してコピーしてください。'; }
    });
    actions.append(copy, feedback);
  }
  details.addEventListener('toggle', () => { if (!completed.has(id)) status.textContent = details.open ? '閉じる' : '開く'; });
  actions.append(save);
  if (category !== 'constants') actions.append(done);
  actions.append(link);
  if (index < cards.length - 2) actions.append(next);
  body.append(actions); details.append(summary, body); card.append(details); refresh();
  return { card, id, category, details, title, search: `${title} ${body.textContent} ${[...body.querySelectorAll('[data-expression]')].map(row => row.dataset.expression).join(' ')}`.normalize('NFKC').toLowerCase() };
});
const nav = $('subject-nav');
for (const [id, name] of [['all', 'すべての分野'], ...Object.entries(subjects).map(([id, info]) => [id, info[0]])]) {
  const button = document.createElement('button');
  button.dataset.subject = id;
  const label = document.createElement('span'); label.textContent = name;
  const count = document.createElement('span'); count.textContent = records.filter(r => id === 'all' || r.category === id).length;
  button.append(label, count);
  button.addEventListener('click', () => { subject = id; if (id === 'constants') mode = 'learn'; render(); (mode === 'advanced' ? $('advanced') : mode === 'review' ? $('practice') : $('library')).scrollIntoView({block:'start'}); });
  nav.append(button);
}
function persist() {
  try { localStorage.setItem('physics-learning-v1', JSON.stringify({saved:[...saved], completed:[...completed], weak:[...weak], reviewLog})); }
  catch { $('library-hint').textContent = 'ブラウザに保存できないため、今回の閲覧中のみ記録します。'; }
}
function render() {
  const words = $('search').value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
  let visible = 0;
  records.forEach(r => {
    r.card.hidden = !((subject === 'all' || r.category === subject) && words.every(w => r.search.includes(w)) && (!$('saved-only').checked || saved.has(r.id)) && (!$('unfinished-only').checked || (r.category !== 'constants' && !completed.has(r.id))));
    if (!r.card.hidden) visible++;
  });
  document.querySelectorAll('.category').forEach(s => { s.hidden = ![...s.querySelectorAll('.formula-card')].some(c => !c.hidden); });
  document.querySelectorAll('[data-subject]').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.subject === subject)); });
  document.querySelectorAll('[data-mode]').forEach(b => { const active = b.dataset.mode === mode; b.setAttribute('aria-pressed', String(active)); b.querySelector('.mode-indicator').textContent = active ? '選択中' : ''; });
  document.body.dataset.mode = mode;
  $('how-to').hidden = mode !== 'learn';
  const reviewing = mode === 'review';
  const deriving = mode === 'advanced';
  $('advanced').hidden = !deriving;
  if (deriving) {
    const lessons = [...document.querySelectorAll('.derivation')];
    lessons.forEach(lesson => { lesson.hidden = subject !== 'all' && lesson.dataset.field !== subject; });
    $('advanced-scope').textContent = (subjects[subject]?.[0] || '全分野') + ' · ' + lessons.filter(lesson => !lesson.hidden).length + ' テーマ';
  }
  $('practice').hidden = !reviewing;
  $('library').hidden = reviewing || deriving;
  $('catalog').hidden = reviewing || deriving;
  if (reviewing) preparePractice();
  $('library-title').textContent = subject === 'all' ? 'すべての公式・単元' : `${subjects[subject][0]}${mode === 'learn' && subject !== 'constants' ? 'を学ぶ' : 'の公式・資料'}`;
  $('result-count').textContent = `${visible} / ${records.length} 件`;
  $('empty-state').hidden = visible !== 0 || reviewing || deriving;
  $('saved-count').textContent = records.filter(r => saved.has(r.id)).length;
  const total = records.filter(r => r.category !== 'constants' && completed.has(r.id)).length;
  $('progress-label').textContent = `${total} / 27 単元を確認済み`;
  $('progress').value = total;
}
function reset() { subject = 'all'; $('search').value = ''; $('saved-only').checked = false; $('unfinished-only').checked = false; render(); }
document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.mode; reset(); subject = mode === 'learn' ? 'mechanics' : 'all'; render(); if (mode !== 'learn') $(mode === 'advanced' ? 'advanced' : 'practice').scrollIntoView({block:'start'}); }));
$('search').addEventListener('input', () => { if ($('search').value.trim()) subject = 'all'; render(); });
$('clear-search').addEventListener('click', () => { $('search').value = ''; render(); $('search').focus(); });
['saved-only','unfinished-only'].forEach(id => $(id).addEventListener('change', render));
$('reset-filters').addEventListener('click', reset);
$('empty-reset').addEventListener('click', reset);
$('saved-top').addEventListener('click', () => { mode = 'learn'; reset(); $('saved-only').checked = true; render(); $('library').scrollIntoView(); $('library').focus({preventScroll:true}); });
function openHash() {
  const id = location.hash.slice(1);
  const r = records.find(r => r.id === id);
  if (r) { mode = 'learn'; reset(); subject = r.category; r.details.open = true; render(); r.card.scrollIntoView({block:'start'}); r.details.querySelector('summary').focus({preventScroll:true}); }
  else if (subjects[id]) { mode = 'learn'; reset(); subject = id; if (id === 'constants') mode = 'learn'; render(); (mode === 'advanced' ? $('advanced') : mode === 'review' ? $('practice') : $('library')).scrollIntoView(); }
  else if (id === 'home') { reset(); subject = mode === 'learn' ? 'mechanics' : 'all'; render(); }
  else if (id === 'how-to') { mode = 'learn'; render(); }
}
window.addEventListener('hashchange', openHash);
let printState;
window.addEventListener('beforeprint', () => { printState = [...document.querySelectorAll('details')].map(d => [d, d.open]); printState.forEach(([d]) => { d.open = true; }); });
window.addEventListener('afterprint', () => { printState?.forEach(([d, open]) => { d.open = open; }); });
$('print-button').addEventListener('click', () => window.print());
const weak = new Set(Array.isArray(stored.weak) ? stored.weak : []);
const practiceItems = records.flatMap(record =>
  [...record.card.querySelectorAll('.formula p')].map(row => ({
    record, row, label: row.querySelector('strong').textContent,
    key: record.id + '/' + row.querySelector('strong').textContent
  }))
);
const scenarioItems = scenarios.map(([id,label,prompt,...pairs]) => {
  const formula = practiceItems.find(item => item.record.id === id && item.label === label);
  const answers = [];
  for (let i = 0; i < pairs.length; i += 2) answers.push({text:pairs[i], reason:pairs[i+1]});
  return {...formula, key:'case/' + id, prompt, answers};
});
function reviewQuestion(base, key, prompt, pairs) {
  const answers = [];
  for (let i = 0; i < pairs.length; i += 2) answers.push({text:pairs[i], reason:pairs[i+1]});
  return {...base, key, prompt, answers};
}
const strategyItems = strategyQuestions.map(([id, prompt, ...pairs]) =>
  reviewQuestion(scenarioItems.find(item => item.record.id === id), 'strategy/' + id, prompt, pairs));
const graphItems = graphQuestions.map(([label, prompt, ...pairs]) => ({
  ...reviewQuestion(scenarioItems.find(item => item.record.id === 'mechanics-1'), 'graph/' + label, prompt, pairs), label, graph:true
}));
const unitChecks = records.filter(r => r.category !== 'constants').map(record => {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'checkbox'; input.checked = true; input.value = record.id;
  input.addEventListener('change', preparePractice);
  label.append(input, record.title); $('units').append(label);
  return input;
});
for (const [id,value] of [['units-all',true],['units-none',false]]) {
  $(id).onclick = () => { unitChecks.forEach(input => input.checked = value); preparePractice(); };
}
const reviewLog = stored.reviewLog || {};
let missed = [];
let answered = false;
let round = [];
let position = 0;
let recalled = 0;
function practicePool() {
  const pool = $('practice-source').value;
  const units = new Set(unitChecks.filter(input => input.checked).map(input => input.value));
  const bank = {scenario:scenarioItems, formula:practiceItems, strategy:strategyItems, graph:graphItems}[$('format').value];
  return bank.filter(item => units.has(item.record.id) && ($('course').value === 'all' || item.row.dataset.level === $('course').value) &&
    (subject === 'all' || item.record.category === subject) &&
    (pool !== 'weak' || weak.has(item.key)) &&
    (pool !== 'due' || reviewLog[item.key]?.due <= Date.now()) &&
    (pool !== 'new' || !reviewLog[item.key]) &&
    (pool !== 'saved' || saved.has(item.record.id))
  );
}
function preparePractice() {
  const size = practicePool().length;
  const limit = Math.min(Number($('practice-size').value), size);
  const history = Object.values(reviewLog);
  const attempts = history.reduce((sum, r) => sum + r.attempts, 0);
  const correct = history.reduce((sum, r) => sum + r.correct, 0);
  $('practice-stats').textContent = '累計 ' + correct + ' / ' + attempts + ' 問正解　苦手 ' + weak.size + ' 問';
  $('practice-progress').textContent = (subjects[subject]?.[0] || '全分野') + ' · 対象 ' + size + ' 問';
  $('practice-question').textContent = size ? ({scenario:'問題文を読み、条件に合う答えを選ぼう。', formula:'公式名に合う式を選ぼう。', strategy:'条件に合う公式と理由を選ぼう。', graph:'速度と時間のグラフから読み取ろう。'}[$('format').value]) : 'この条件で出題できる公式はありません。';
  $('practice-start').hidden = !size;
  $('practice-start').textContent = limit + '問に挑戦';
  $('practice-options').replaceChildren();
  for (const id of ['practice-answer','practice-next','practice-retry']) $(id).hidden = true;
}
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function begin(items) {
  round = shuffle(items).slice(0, Number($('practice-size').value));
  missed = [];
  position = recalled = 0;
  if (round.length) showPracticeItem();
}
function showPracticeItem() {
  answered = false;
  const item = round[position];
  $('practice-progress').textContent = (position + 1) + ' / ' + round.length + ' 問　' + (item.key.startsWith('strategy/') ? '' : subjects[item.record.category][0] + ' › ' + item.record.title);
  $('practice-question').textContent = item.prompt || item.label + 'を表す式はどれ？';
  if (item.graph) $('practice-question').append(velocityGraph());
  const options = $('practice-options');
  options.replaceChildren();
  const alternatives = shuffle(practiceItems).filter(other =>
    other.record.id !== item.record.id && other.label !== item.label &&
    other.row.dataset.expression !== item.row.dataset.expression
  );
  alternatives.sort((a,b) => Number(b.record.category === item.record.category) - Number(a.record.category === item.record.category));
  const choices = [item];
  for (const other of alternatives) {
    if (choices.every(choice => choice.row.dataset.expression !== other.row.dataset.expression)) choices.push(other);
    if (choices.length === 4) break;
  }
  for (const choice of shuffle(item.answers || choices)) {
    const button = document.createElement('button');
    if (item.answers) button.textContent = choice.text;
    else button.setAttribute('aria-label', choice.row.dataset.expression);
    if (!item.answers) button.append(choice.row.querySelector('math').cloneNode(true));
    button.addEventListener('click', () => grade(item, choice, button));
    button.dataset.correct = String(choice === (item.answers?.[0] || item));
    options.append(button);
  }
  for (const id of ['practice-start','practice-answer','practice-next','practice-retry']) $(id).hidden = true;
  options.firstElementChild.focus({preventScroll:true});
}
function grade(item, choice, selectedButton) {
  if (answered) return;
  answered = true;
  const good = (item.answers?.[0] || item) === choice;
  const entry = reviewLog[item.key] || {attempts:0, correct:0, streak:0};
  entry.attempts++;
  if (good) {
    recalled++; entry.correct++; entry.streak++; weak.delete(item.key);
  } else {
    missed.push(item); entry.streak = 0; weak.add(item.key);
  }
  const days = [1,1,3,7,14][Math.min(entry.streak,4)];
  const due = new Date();
  due.setHours(0,0,0,0); due.setDate(due.getDate()+days);
  entry.due = due.getTime(); reviewLog[item.key] = entry; persist();
  for (const button of $('practice-options').children) {
    button.disabled = true;
    const correct = button.dataset.correct === 'true';
    if (correct || button === selectedButton) {
      button.classList.add(correct ? 'right-choice' : 'wrong-choice');
      const verdict = document.createElement('span');
      verdict.className = 'choice-verdict';
      verdict.textContent = correct ? (good ? '正解 · あなたの選択' : '正解') : '不正解 · あなたの選択';
      const answerText = button.getAttribute('aria-label') || button.textContent;
      button.setAttribute('aria-label', verdict.textContent + '：' + answerText);
      button.prepend(verdict);
    }
  }
  const feedback = $('practice-answer');
  feedback.replaceChildren(document.createTextNode(item.answers ? (good ? '正解。' : '不正解。' + choice.reason + '　') + item.answers[0].text + '。' + item.answers[0].reason : good ? '正解。' : '選んだ式は「' + choice.record.title + '・' + choice.label + '」。正解は次の式です。'));
  if (!item.graph && !item.key.startsWith('strategy/')) feedback.append(item.row.querySelector('.equation').cloneNode(true));
  for (const [caption, source] of [
    ['この単元の例題', item.record.card.querySelector('.example')],
    ['この単元の導出', document.querySelectorAll('.derivation')[records.indexOf(item.record)]]
  ]) {
    const button = document.createElement('button'); button.textContent = caption;
    button.onclick = () => {
      const dialog = $('study-dialog');
      const copy = source.cloneNode(true); if (copy.tagName === 'DETAILS') copy.open = true;
      $('study-content').replaceChildren(copy); dialog.showModal();
    };
    feedback.append(button);
  }
  feedback.hidden = false;
  $('practice-next').textContent = position + 1 < round.length ? '次の問題' : '結果を見る';
  $('practice-next').hidden = false;
  $('practice-next').focus({preventScroll:true});
}
$('practice-start').addEventListener('click', () => begin(practicePool()));
$('practice-retry').addEventListener('click', () => begin(missed));
for (const id of ['practice-size','practice-source','course','format']) $(id).addEventListener('change', preparePractice);
$('practice-next').addEventListener('click', () => {
  if (++position < round.length) return showPracticeItem();
  preparePractice();
  $('practice-progress').textContent = '今回の結果';
  $('practice-question').textContent = round.length + '問中 ' + recalled + '問正解';
  $('practice-retry').hidden = missed.length === 0;
  if (missed.length) {
    $('practice-answer').textContent = '解き直す公式：' + missed.map(item => item.label).join('、');
    $('practice-answer').hidden = false;
  }
});
$('search-panel').addEventListener('toggle', () => {
  if ($('search-panel').open) $('search').focus();
  else if ($('search').value) { $('search').value = ''; render(); }
});
const recedingSound = reviewQuestion(scenarioItems.find(item => item.record.id === 'waves-2'), 'related/waves-2',
  '今度は音源が静止した観測者から遠ざかる。音速 340 m/s、音源の速さ 34 m/s、音源の振動数 500 Hz のとき、聞こえる振動数は？',
  ['約 455 Hz','山の間隔が広がるので 500 × 340 ÷ (340 + 34) ≈ 455 Hz。',
   '約 556 Hz','分母で 34 を引くのは近づく場合。','500 Hz','音源が動くと、山が届く時間間隔が変わる。','450 Hz','動くのは音源なので、音源の速さは分母に入る。']);
scenarioItems.forEach(item => addExamplePractice(item.record.id === 'waves-2' ? recedingSound : item));
render(); openHash();
