
"use strict";

// 問題データ
const questions = [
  {
    question: "DNSの主な役割は何でしょうか？",
    answers: [
      "通信内容を暗号化する",
      "ドメイン名をIPアドレスに対応付ける",
      "ウイルスを検出する",
      "Webページを保存する"
    ],
    correct: 1,
    explanation: "DNSはドメイン名からIPアドレスを調べる仕組みです。"
  },
  {
    question: "HTTPSで通信を保護する技術は？",
    answers: ["FTP", "SMTP", "TLS", "DHCP"],
    correct: 2,
    explanation: "HTTPSではTLSを利用して通信を保護します。"
  },
  {
    question: "IPv4アドレスは何ビットですか？",
    answers: [
      "16ビット",
      "32ビット",
      "64ビット",
      "128ビット"
    ],
    correct: 1,
    explanation: "IPv4は32ビット、IPv6は128ビットです。"
  },
  {
    question: "2要素認証の組み合わせとして適切なのは？",
    answers: [
      "パスワードと指紋認証",
      "パスワードと秘密の質問",
      "パスワードと別のパスワード",
      "PINとパスワード"
    ],
    correct: 0,
    explanation: "知識要素のパスワードと生体要素の指紋を組み合わせています。"
  },
  {
    question: "JavaScriptの配列で最初の要素の添字は？",
    answers: ["-1", "0", "1", "2"],
    correct: 1,
    explanation: "JavaScriptの配列は0番から始まります。"
  }
];

// 問題番号と正解数
let currentQuestion = 0;
let score = 0;

// HTML要素
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const progressElement = document.getElementById("progress");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

// 問題表示
function showQuestion() {
  const q = questions[currentQuestion];

  questionElement.textContent = q.question;
  progressElement.textContent =
    `問題 ${currentQuestion + 1} / ${questions.length}`;

  answersElement.innerHTML = "";
  feedbackElement.textContent = "";
  nextButton.hidden = true;

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = `${index + 1}. ${answer}`;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    answersElement.appendChild(button);
  });
}

// 回答判定
function checkAnswer(selectedIndex) {
  const q = questions[currentQuestion];
  const buttons = answersElement.querySelectorAll("button");

  // 二重回答防止
  buttons.forEach(button => {
    button.disabled = true;
  });

  if (selectedIndex === q.correct) {
    score++;
    feedbackElement.textContent =
      "正解！ " + q.explanation;
  } else {
    feedbackElement.textContent =
      "不正解！ " + q.explanation;
    buttons[selectedIndex].classList.add("wrong");
  }

  // 正解のボタン→緑色にする
  buttons[q.correct].classList.add("correct");
  nextButton.hidden = false;
}

// 次の問題
nextButton.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// 結果表示
function showResult() {
  document.getElementById("quiz-area").hidden = true;
  document.getElementById("result-area").hidden = false;

  document.getElementById("score").textContent =
    `${questions.length}問中 ${score}問正解！`;
}

// 最初から
restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;

  document.getElementById("quiz-area").hidden = false;
  document.getElementById("result-area").hidden = true;

  showQuestion();
});

// 最初の問題を表示
showQuestion();
