const questions = [
  {
    text: "知らない家で一晩過ごすなら、どこが一番落ち着かない？",
    answers: [
      { label: "古い仏間。襖の向こうに気配がある", scores: { ghost: 3, maze: 1 } },
      { label: "地下室。壁の奥から何かが動く音がする", scores: { monster: 3, mind: 1 } },
      { label: "鏡のある洗面所。自分の顔が遅れて動く", scores: { mind: 3, ghost: 1 } },
      { label: "長い廊下。同じ角に何度も戻ってくる", scores: { maze: 3, mind: 1 } },
    ],
  },
  {
    text: "映画で一番ぞくっとする瞬間は？",
    answers: [
      { label: "誰もいない場所から名前を呼ばれる", scores: { ghost: 3 } },
      { label: "正体不明の影が全速力で近づいてくる", scores: { monster: 3 } },
      { label: "主人公の記憶が信用できなくなる", scores: { mind: 3 } },
      { label: "出口だと思った扉が別の部屋につながる", scores: { maze: 3 } },
    ],
  },
  {
    text: "怖い話を聞いた後、ついやってしまうことは？",
    answers: [
      { label: "部屋の四隅や天井を確認する", scores: { ghost: 2, monster: 1 } },
      { label: "鍵や窓を何度もチェックする", scores: { monster: 2, maze: 1 } },
      { label: "話の矛盾を考え続ける", scores: { mind: 2, maze: 1 } },
      { label: "帰り道を明るいルートに変える", scores: { maze: 2, ghost: 1 } },
    ],
  },
  {
    text: "あなたが探索ゲームで最初に調べるものは？",
    answers: [
      { label: "古い写真や日記", scores: { ghost: 3, mind: 1 } },
      { label: "武器になりそうな道具", scores: { monster: 3 } },
      { label: "録音データや診療記録", scores: { mind: 3 } },
      { label: "地図や鍵の位置", scores: { maze: 3 } },
    ],
  },
  {
    text: "暗闇で聞こえたら一番嫌な音は？",
    answers: [
      { label: "畳を擦るような足音", scores: { ghost: 3 } },
      { label: "湿った呼吸と爪が床を掻く音", scores: { monster: 3 } },
      { label: "自分と同じ声の独り言", scores: { mind: 3 } },
      { label: "遠くで開閉を繰り返すドア", scores: { maze: 3 } },
    ],
  },
  {
    text: "恐怖に対して、あなたはどちらかというと？",
    answers: [
      { label: "見えない相手ほど想像が膨らむ", scores: { ghost: 2, mind: 1 } },
      { label: "追われると頭が真っ白になる", scores: { monster: 2, maze: 1 } },
      { label: "理由が分からない状況が苦手", scores: { mind: 2, ghost: 1 } },
      { label: "逃げ道が少ない場所が苦手", scores: { maze: 2, monster: 1 } },
    ],
  },
  {
    text: "ホラーの舞台にするなら、どれが一番惹かれる？",
    answers: [
      { label: "雨の夜の古い旅館", scores: { ghost: 3 } },
      { label: "封鎖された研究施設", scores: { monster: 3 } },
      { label: "記憶が曖昧になる病院", scores: { mind: 3 } },
      { label: "終電後の巨大な駅", scores: { maze: 3 } },
    ],
  },
  {
    text: "最後に一つだけ持っていけるなら？",
    answers: [
      { label: "お守り", scores: { ghost: 3 } },
      { label: "懐中電灯", scores: { monster: 2, maze: 1 } },
      { label: "録音機", scores: { mind: 3 } },
      { label: "方位磁石", scores: { maze: 3 } },
    ],
  },
];

const results = {
  ghost: {
    title: "ふわふわゴーストタイプ",
    image: "assets/result-ghost.png",
    copy:
      "あなたは、はっきり見える恐怖よりも「そこにいるかもしれない」気配に反応するタイプ。静かな部屋や古い思い出に、かわいいけれど少し切ない余韻を感じます。",
    trigger: "見えない気配、古い部屋、月明かり",
    recommend: "かわいい怪談、やさしい心霊ホラー",
  },
  monster: {
    title: "のそのそゾンビタイプ",
    image: "assets/result-zombie.png",
    copy:
      "あなたの恐怖スイッチは、後ろからじわじわ近づいてくる気配。追われる展開に弱いけれど、ちょっと不器用なゾンビなら応援したくなる人です。",
    trigger: "足音、追いかけっこ、閉じた扉",
    recommend: "ポップなゾンビ映画、サバイバルゲーム",
  },
  mind: {
    title: "おすましヴァンパイアタイプ",
    image: "assets/result-vampire.png",
    copy:
      "あなたは雰囲気と駆け引きを味わうタイプ。怖さの中に美しさや謎があると一気に惹きこまれます。上品で少しミステリアスなホラーが似合います。",
    trigger: "秘密、夜会、あやしい微笑み",
    recommend: "ゴシックホラー、考察系スリラー",
  },
  maze: {
    title: "きらきら魔女タイプ",
    image: "assets/result-witch.png",
    copy:
      "あなたに刺さるのは、日常が少しだけ魔法でねじれる怖さ。迷路みたいな屋敷や不思議な道具にわくわくしながら、気づけば異界に踏み込んでいます。",
    trigger: "魔法の道具、迷路、光る小瓶",
    recommend: "ファンタジーホラー、脱出ゲーム",
  },
};

const startView = document.querySelector("#startView");
const questionView = document.querySelector("#questionView");
const resultView = document.querySelector("#resultView");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");
const questionCount = document.querySelector("#questionCount");
const questionTitle = document.querySelector("#questionTitle");
const answers = document.querySelector("#answers");
const resultTitle = document.querySelector("#resultTitle");
const resultImage = document.querySelector("#resultImage");
const resultCopy = document.querySelector("#resultCopy");
const resultTrigger = document.querySelector("#resultTrigger");
const resultRecommend = document.querySelector("#resultRecommend");
const copyStatus = document.querySelector("#copyStatus");

let currentIndex = 0;
let scores = {};
let currentResultKey = "";

document.querySelector("#startButton").addEventListener("click", startQuiz);
document.querySelector("#restartButton").addEventListener("click", startQuiz);
document.querySelector("#shareButton").addEventListener("click", copyResult);
document.querySelector("#saveImageButton").addEventListener("click", saveResultImage);

function startQuiz() {
  currentIndex = 0;
  currentResultKey = "";
  scores = { ghost: 0, monster: 0, mind: 0, maze: 0 };
  copyStatus.textContent = "";
  showView(questionView);
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentIndex];
  const total = questions.length;
  const markers = ["A", "B", "C", "D"];

  questionCount.textContent = `質問 ${currentIndex + 1} / ${total}`;
  questionTitle.textContent = question.text;
  progressText.textContent = `${currentIndex + 1}問目`;
  progressBar.style.width = `${(currentIndex / total) * 100}%`;

  answers.replaceChildren(
    ...question.answers.map((answer, index) => {
      const button = document.createElement("button");
      const marker = document.createElement("span");
      const label = document.createElement("strong");

      button.className = "answer-button";
      button.type = "button";
      marker.textContent = markers[index];
      label.textContent = answer.label;
      button.append(marker, label);
      button.addEventListener("click", () => selectAnswer(answer.scores));
      return button;
    }),
  );
}

function selectAnswer(answerScores) {
  Object.entries(answerScores).forEach(([key, value]) => {
    scores[key] += value;
  });

  currentIndex += 1;

  if (currentIndex < questions.length) {
    renderQuestion();
    return;
  }

  showResult();
}

function showResult() {
  currentResultKey = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const result = results[currentResultKey];

  resultTitle.textContent = result.title;
  resultImage.src = result.image;
  resultImage.alt = `${result.title}のかわいいホラー画像`;
  resultCopy.textContent = result.copy;
  resultTrigger.textContent = result.trigger;
  resultRecommend.textContent = result.recommend;
  progressText.textContent = "診断完了";
  progressBar.style.width = "100%";
  showView(resultView);
}

function showView(activeView) {
  [startView, questionView, resultView].forEach((view) => {
    view.classList.toggle("active", view === activeView);
  });
}

async function copyResult() {
  if (!currentResultKey) return;

  const result = results[currentResultKey];
  const text = `ホラー診断の結果: ${result.title}\n${result.copy}\nおすすめ: ${result.recommend}`;

  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
    } else {
      fallbackCopy(text);
    }
    copyStatus.textContent = "結果をコピーしました。";
  } catch {
    try {
      fallbackCopy(text);
      copyStatus.textContent = "結果をコピーしました。";
    } catch {
      copyStatus.textContent = "コピーできませんでした。";
    }
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.inset = "0 auto auto 0";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

async function saveResultImage() {
  if (!currentResultKey) return;

  const result = results[currentResultKey];
  copyStatus.textContent = "画像を作成中です...";

  try {
    const image = await loadImage(result.image);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const width = 1080;
    const height = 1350;

    canvas.width = width;
    canvas.height = height;

    drawResultCard(ctx, image, result, width, height);
    downloadCanvas(canvas, `horror-shindan-${currentResultKey}.png`);
    copyStatus.textContent = "結果画像を保存しました。";
  } catch {
    copyStatus.textContent = "画像を保存できませんでした。";
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function drawResultCard(ctx, image, result, width, height) {
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--ember").trim() || "#d9914f";

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#141112");
  gradient.addColorStop(0.52, "#251b20");
  gradient.addColorStop(1, "#0b0c0f");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(179, 38, 58, 0.18)";
  ctx.beginPath();
  ctx.arc(920, 165, 240, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(217, 145, 79, 0.12)";
  ctx.beginPath();
  ctx.arc(128, 1160, 280, 0, Math.PI * 2);
  ctx.fill();

  roundRect(ctx, 78, 78, width - 156, height - 156, 34);
  ctx.fillStyle = "rgba(255, 255, 255, 0.055)";
  ctx.fill();
  ctx.strokeStyle = "rgba(246, 239, 231, 0.18)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.font = '900 34px "Noto Sans JP", system-ui, sans-serif';
  ctx.fillText("HORROR TASTE DIAGNOSTIC", 128, 150);

  drawCoverImage(ctx, image, 270, 205, 540, 540, 28);

  ctx.fillStyle = "#f6efe7";
  ctx.font = '900 68px "Noto Sans JP", system-ui, sans-serif';
  wrapText(ctx, result.title, 128, 855, 824, 78, 2);

  ctx.fillStyle = "#c9b9ab";
  ctx.font = '500 34px "Noto Sans JP", system-ui, sans-serif';
  wrapText(ctx, result.copy, 128, 955, 824, 54, 4);

  drawInfoPill(ctx, "怖さの入口", result.trigger, 128, 1190, 390, 104);
  drawInfoPill(ctx, "おすすめ", result.recommend, 562, 1190, 390, 104);
}

function drawCoverImage(ctx, image, x, y, width, height, radius) {
  ctx.save();
  roundRect(ctx, x, y, width, height, radius);
  ctx.clip();

  const ratio = Math.max(width / image.width, height / image.height);
  const drawWidth = image.width * ratio;
  const drawHeight = image.height * ratio;
  const drawX = x + (width - drawWidth) / 2;
  const drawY = y + (height - drawHeight) / 2;

  ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
  ctx.restore();

  roundRect(ctx, x, y, width, height, radius);
  ctx.strokeStyle = "rgba(246, 239, 231, 0.26)";
  ctx.lineWidth = 4;
  ctx.stroke();
}

function drawInfoPill(ctx, label, value, x, y, width, height) {
  roundRect(ctx, x, y, width, height, 22);
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fill();
  ctx.strokeStyle = "rgba(246, 239, 231, 0.14)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#8c7a70";
  ctx.font = '700 24px "Noto Sans JP", system-ui, sans-serif';
  ctx.fillText(label, x + 28, y + 34);

  ctx.fillStyle = "#f6efe7";
  ctx.font = '800 28px "Noto Sans JP", system-ui, sans-serif';
  wrapText(ctx, value, x + 28, y + 72, width - 56, 36, 2);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = Infinity) {
  const lines = [];
  let line = "";

  for (const char of text) {
    const testLine = line + char;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = char;
      if (lines.length === maxLines) break;
    } else {
      line = testLine;
    }
  }

  if (line && lines.length < maxLines) {
    lines.push(line);
  }

  lines.forEach((lineText, index) => {
    ctx.fillText(lineText, x, y + index * lineHeight);
  });
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function downloadCanvas(canvas, filename) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
