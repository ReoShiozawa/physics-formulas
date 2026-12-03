// 各選択肢に、公式を使える条件まで含める。先頭が正答。
const strategyQuestions = [
  ['mechanics-4', '外力の力積を無視できる短い衝突で、台車がくっついた。直後の速度を求める方針は？',
    '運動量保存。2 台をひとまとめにして衝突前後を比べる', '外からの力積がほぼゼロなら全運動量は変わらない。',
    '力学的エネルギー保存。衝突前後の運動エネルギーを等しくする', '合体では変形などにエネルギーが移る。',
    '等加速度運動。衝突中の加速度を一定とおく', '衝突中の力が一定という条件はない。',
    '力のつり合い。各台車の合力をゼロとおく', '衝突中、各台車は相手から力を受ける。'],
  ['waves-1', '水面の同じ点で毎秒通過する山の数と、隣り合う山の距離が分かった。波の速さを求めるには？',
    'v = fλ。1 秒間の山の数に、山一つ分の間隔を掛ける', '波は 1 周期で 1 波長進む。',
    'v = λ/f。山の間隔を振動数で割る', '波長を割る相手は周期。',
    'v = f/λ。山の数を間隔で割る', '振動数に距離を掛けると単位が m/s になる。',
    'v = λT。山の間隔に周期を掛ける', '1 周期あたりの距離を時間で割る。'],
  ['thermodynamics-2', '密閉した注射器の気体をゆっくり圧縮し、温度を一定に保った。体積から圧力の変化を求めるには？',
    'ボイルの法則。圧力と体積の積を一定とする', '一定量の理想気体を一定温度に保つ条件に合う。',
    'シャルルの法則。体積と絶対温度の比を一定とする', 'この関係には圧力一定の条件が要る。',
    '圧力と絶対温度の比を一定とする', 'その関係には体積一定の条件が要る。',
    '断熱変化の式を使う。ゆっくりなら熱の出入りはゼロ', '温度一定と断熱は別の条件。'],
  ['electricity-2', '電池の両端に抵抗を 2 本、別々の枝でつないだ。電池から流れ出す電流を求めるには？',
    '各枝で I = V/R を使い、電流を足す', '並列では電圧が共通で、分岐前の電流は枝の電流の和。',
    '抵抗値を足し、電池の電圧をその和で割る', '抵抗値をそのまま足せるのは直列。',
    '電圧を必ず半分ずつにして各抵抗にかける', '両方の枝が電池の両端につながっている。',
    '一方の枝で求めた電流を電池の電流とする', 'もう一方の枝にも電流が流れる。'],
  ['atomic-5', 'ある核種の半減期と経過時間が分かった。初めの個数から残る個数の期待値を見積もるには？',
    '半減期が来るたび、その時点の個数に ½ を掛ける', '同じ時間ごとに同じ割合が残る。',
    '半減期ごとに最初の個数の半分を引く', '崩壊する個数は残っている個数によって変わる。',
    '初めの個数を経過した半減期の回数で割る', '半減期 1 回でも半分に減る。',
    '経過時間に比例して残る個数を増やす', '崩壊した原子核はもとの核種から減っていく。']
];

const graphQuestions = [
  ['変位', '0 秒から 4 秒までの変位は？', '0 m', '軸の上の三角形は +2 m、下は −2 m。符号をつけて足すと 0 m。', '4 m', 'これは移動距離。', '2 m', '前半だけの変位。', '−2 m', '後半だけの変位。'],
  ['移動距離', '0 秒から 4 秒までに進んだ道のりは？', '4 m', '2 秒で折り返す。前半と後半で 2 m ずつ進むので合計 4 m。', '0 m', '出発点に戻っても道のりは残る。', '2 m', '折り返した後の分も足す。', '−4 m', '道のりは負にならない。'],
  ['加速度', '1 秒から 3 秒までの平均加速度は？', '−1 m/s²', '速度が +1 から −1 m/s に変化する。変化量 −2 m/s を 2 秒で割る。', '+1 m/s²', '傾きは右下がり。', '−2 m/s²', '速度変化を経過時間で割る。', '0 m/s²', '速度が途中でゼロになっても傾きは一定。']
];

function velocityGraph() {
  const figure = document.createElement('div');
  figure.innerHTML = '<svg class="velocity-chart" viewBox="0 0 320 175" role="img" aria-label="速度と時間のグラフ。直線が (0秒, +2 m/s)、(2秒, 0 m/s)、(4秒, −2 m/s) を通る。"><title>速度と時間</title><path d="M50 35H270 M50 145H270 M160 35V145 M270 35V145" fill="none" stroke="#c5cfdb" stroke-dasharray="4 4"/><path d="M50 22V154 M44 90H292" fill="none" stroke="#314862"/><path d="M50 35L270 145" fill="none" stroke="#155e99" stroke-width="3"/><g fill="#19354c" font-size="13"><text x="8" y="16">速度 (m/s)</text><text x="23" y="40">+2</text><text x="32" y="95">0</text><text x="20" y="150">−2</text><text x="49" y="106">0</text><text x="158" y="108">2</text><text x="268" y="108">4</text><text x="247" y="169">時間 (s)</text></g></svg>';
  return figure.firstElementChild;
}

function disclosure(title) {
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = title;
  details.append(summary);
  return details;
}

function addExamplePractice(item) {
  const example = item.record.card.querySelector('.example');
  const answer = example.querySelector('.answer');
  const solution = answer.closest('details');
  const steps = answer.querySelectorAll('.solution-step');
  const hints = disclosure('ヒント 1　着目する条件');
  hints.className = 'guided-hints';
  hints.append(answer.firstElementChild.cloneNode(true));
  const formula = disclosure('ヒント 2　使う公式');
  for (const line of steps[0].querySelectorAll('.solution-line')) formula.append(line.cloneNode(true));
  const setup = disclosure('ヒント 3　最初の代入');
  const firstLine = steps[1].querySelector('.solution-line').cloneNode(true);
  setup.append(firstLine);
  formula.append(setup);
  hints.append(formula);
  solution.before(hints);

  const related = disclosure('類題を1問解く');
  related.className = 'related-task';
  const prompt = document.createElement('p');
  prompt.textContent = item.prompt;
  const options = document.createElement('div');
  options.className = 'related-options';
  for (const choice of shuffle(item.answers)) {
    const button = document.createElement('button');
    button.textContent = choice.text;
    button.dataset.reason = choice.reason;
    button.dataset.correct = String(choice === item.answers[0]);
    options.append(button);
  }
  const result = document.createElement('p');
  result.setAttribute('role', 'status');
  related.append(prompt, options, result);
  solution.after(related);
}

document.addEventListener('click', event => {
  const choice = event.target.closest('.related-options button');
  if (!choice) return;
  const correct = choice.dataset.correct === 'true';
  choice.setAttribute('aria-pressed','true');
  for (const other of choice.parentElement.children) {
    if (other !== choice) other.setAttribute('aria-pressed','false');
  }
  choice.parentElement.nextElementSibling.textContent = (correct ? '正解。' : 'もう一度考えよう。') + choice.dataset.reason;
});
