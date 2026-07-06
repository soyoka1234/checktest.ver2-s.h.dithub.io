let gameState = "START"; // "START", "PLAY", "RESULT"
let currentQuestion = 0;
let score = 0;

// クイズのデータ（エラーの原因をすべて修正しました）
// choiceA(左)を選んでほしい問題は answer: 0、choiceB(右)を選んでほしい問題は answer: 1 に統一
let questions = [
  {
    text: "デートの約束を当日変更された時の連絡、\nあなたがすきなのはどっち？",
    choiceA: "「本当にごめん体調崩した…\n次空いてる日とか\n教えてほしいんだけど...\n何日なら都合いいかな？」",
    choiceB: "「ごめん！\n行くの遅くなっちゃいそう\nなんだけどそれでも平気かな？\n俺は別日でも大丈夫」",
    answer: 1
  },
  {
    text: "終電を逃しそうな夜の引き止め方、\nドキッとするのはどっち？",
    choiceA: "「危ないからタクシー代出すよ、\n気をつけて帰りなね？」",
    choiceB: "「一晩中一緒にいたいなー。\nあ、何もしないから\n朝まで一緒にいよ？」",
    answer: 1  
  },
  {
    text: "彼が酔っぱらっている時の甘えられ方、\n許せちゃうのはどっち？",
    choiceA: "「酔っぱらっちゃった！\n一緒にお風呂入ろう」",
    choiceB: "「おいで\nずっとこーしたかった\n（ハグしながら）」",
    answer: 1
  },
  {
    text: "他の女の子と2人で歩いているのを見ちゃった時の\n彼の言い訳、許せるのはどっち？",
    choiceA: "「それ昨日のサークルの帰り道だと思う\n心配かけてごめんね」",
    choiceB: "「ただの後輩だよ！\nなに？心配でもしちゃった？」",
    answer: 1
  },
  {
    text: "深夜2時に突然かかってきた電話の第一声、\nキュンとするのはどっち？",
    choiceA: "「遅くに本当にごめん！\n急に声が聞きたくなっちゃって。\n明日早いしすぐ切るね」",
    choiceB: "「いまなにしてんの～？\n暇だからちょっと付き合ってくんない？」",
    answer: 1
  },
  {
    text: "インスタのストーリーへの反応、\nより距離が縮まった気がするのはどっち？",
    choiceA: "「そのカフェおしゃれだね！\nどこ行ってきたの？」",
    choiceB: "「え、めっちゃかわいい\n今度俺も行きたいから\n他のおすすめ教えてよ」",
    answer: 1
  },
  {
    text: "しばらく未読無視された後の、\n彼からの生存報告LINEはどっち？",
    choiceA: "「返信遅くなって本当にごめん！\n通知が埋もれてた。\n体調とか崩してない？」",
    choiceB: "「そういえばさ、\n来週の土日とかなんかするの？」",
    answer: 1
  },
  {
    text: "あなたの髪型が変わった時の言葉、\nどっちが言われてみたい？",
    choiceA: "「あ、髪切った？すごく似合ってるよ。\n前のも好きだけど、今のも可愛いね」",
    choiceB: "「え、髪切ったの？\n俺のために短くしてくれたの？」",
    answer: 1
  },
  {
    text: "記念日や誕生日のデートプラン、\nワクワクするのはどっち？",
    choiceA: "「行きたいって言ってたお店予約したよ！\nプレゼントも用意したから\n楽しみにしてて」",
    choiceB: "「行きたいところあるから\nキレイ目な服着てきてね」",
    answer: 1
  },
  {
    text: "あなたが彼以外の男の子と話しているの見て\nとってほしい行動は？",
    choiceA: "「他の男の人と話してると、\n少し寂しくなっちゃうな…\nわがままでごめんね」",
    choiceB: "「こっちおいで\n俺と話してた方が楽しくない？」",
    answer: 1
  }
];

function setup() {
  createCanvas(600, 440);
  textWrap(WORD);
}

function draw() {
  background(245, 240, 245); 

  if (gameState === "START") {
    drawStartScreen();
  } else if (gameState === "PLAY") {
    drawPlayScreen();
  } else if (gameState === "RESULT") {
    drawResultScreen();
  }
}

function drawStartScreen() {
  textAlign(CENTER, CENTER);
  fill(50);
  textSize(32);
  text("あなたがすきなのはどっち？", width / 2, height / 2 - 60);
  
  textSize(16);
  fill(80);
  text("好みのセリフを選んで進もう！\nあなたの恋愛傾向がわかっちゃうかも…？", width / 2, height / 2 - 10);
  
  fill(255);
  stroke(180, 100, 180);
  strokeWeight(2);
  rectMode(CENTER);
  rect(width / 2, height / 2 + 80, 240, 50, 10);
  
  fill(50);
  noStroke();
  textSize(18);
  text("Press SPACE to Start", width / 2, height / 2 + 80);
  rectMode(CORNER);
}

function drawPlayScreen() {
  let q = questions[currentQuestion];
  
  fill(120);
  noStroke();
  textSize(16);
  textAlign(LEFT, TOP);
  text("第 " + (currentQuestion + 1) + " 問 / 全 " + questions.length + " 問", 20, 20);
  textAlign(RIGHT, TOP);
  text("現在の沼り度ポイント: " + score + "点", width - 20, 20);

  // 問題文
  fill(30);
  textAlign(CENTER, CENTER);
  textSize(20);
  text(q.text, width / 2, 90);

  // 左枠
  fill(255);
  stroke(200);
  strokeWeight(2);
  rect(40, 160, 240, 180, 10);
  
  // 右枠
  fill(255);
  stroke(200);
  rect(320, 160, 240, 180, 10);

  // 選択肢テキスト
  noStroke();
  fill(50);
  textSize(15);
  textAlign(CENTER, CENTER);
  text(q.choiceA, 50, 170, 220, 160); 
  text(q.choiceB, 330, 170, 220, 160);

  // 操作ガイド
  fill(120);
  textSize(14);
  text("← 左矢印キー で選択", 160, 370);
  text("右矢印キー → で選択", 440, 370);
}

function drawResultScreen() {
  textAlign(CENTER, CENTER);
  fill(50);
  textSize(32);
  text("結果発表", width / 2, height / 2 - 80);
  
  textSize(24);
  let totalScore = score;
  let maxScore = questions.length * 10; 
  text("あなたの沼り度: " + totalScore + " / " + maxScore + " 点", width / 2, height / 2 - 20);
  
  let rankText = "";
  let commentText = "";
  if (totalScore >= 80) {
    rankText = "【刺激を求める 沼り型タイプ】";
    commentText = "ちょっと強引でマイペースな相手に惹かれやすいかも？\n振り回される恋愛が楽しくなりがちな、情に厚いタイプです。";
  } else if (totalScore >= 40) {
    rankText = "【バランス重視の 優柔不断タイプ】";
    commentText = "誠実な人がいいと思いつつも、甘えられると断れない？\n相手の雰囲気次第で、どっちにも転がれる柔軟性があります。";
  } else {
    rankText = "【安心第一の 現実主義タイプ】";
    commentText = "誠実さと安心感を何よりも大切にするタイプです！\n危険な香りのするセリフには一切惑わされない、強い心の持ち主。";
  }
  
  fill(150, 50, 50);
  textSize(22);
  text(rankText, width / 2, height / 2 + 30);
  
  fill(80);
  textSize(14);
  text(commentText, width / 2, height / 2 + 80);
  
  textSize(16);
  fill(120);
  text("Press SPACE to Title", width / 2, height / 2 + 150);
}

function keyPressed() {
  if (gameState === "START") {
    if (key === ' ') {
      gameState = "PLAY";
      currentQuestion = 0;
      score = 0;
    }
  } else if (gameState === "PLAY") {
    let q = questions[currentQuestion];
    
    // 左矢印キーが押された
    if (keyCode === LEFT_ARROW) {
      if (q.answer === 0) {
        score += 10; 
      }
      nextQuestion();
    }
    // 右矢印キーが押された
    if (keyCode === RIGHT_ARROW) {
      if (q.answer === 1) {
        score += 10; 
      }
      nextQuestion();
    }
  } else if (gameState === "RESULT") {
    if (key === ' ') {
      gameState = "START";
    }
  }
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion >= questions.length) {
    gameState = "RESULT";
  }
}
