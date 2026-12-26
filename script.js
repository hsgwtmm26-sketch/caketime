// 誕生日アプリ
//  誕生日の人：風船画面を出す。風船をクリックしたらケーキ画面
//  誕生日じゃない人：時計画面を出す。クリックしたらカウントダウン

const monthInput = document.getElementById("monthInput");
const dayInput = document.getElementById("dayInput");
const yearInput = document.getElementById("yearInput");
const startBtn = document.getElementById("startBtn");
const inputScreen = document.getElementById("inputScreen");
const balloonScreen = document.getElementById("balloonScreen");
const cakeScreen = document.getElementById("cakeScreen");
const messageScreen = document.getElementById("messageScreen");
const clockScreen = document.getElementById("clockScreen");
const countScreen = document.getElementById("countScreen");

const inputError = document.getElementById("inputError");
 
const balloonArea = document.getElementById("balloonArea");

const tapBalloon = document.getElementById("tapBalloon");

const candleBtn = document.getElementById("candleBtn")
const flameCover = document.getElementById("flameCover")
const flameGlow = document.getElementById("flameGlow")

const confettiArea = document.getElementById("confettiArea")
const confettiColors = ['#e4572e', '#7a1f2b', '#f4c95d', '#1d4e89', '#9cc184', '#f7c8d8'];

const messageTitle = document.getElementById("messageTitle")
const cakeHint = document.getElementById("cakeHint")
const backBtnCake = document.getElementById("backBtnCake");

// 入力した誕生日を入れる箱（計算の所からも見えるように外に作る）
let birthMonth = 0;
let birthDay = 0;
let birthYear = 0;

// Startボタン：入力を読んで、今日が誕生日か比べる
startBtn.addEventListener('click',() => {
 const month = Number(monthInput.value)
 const day = Number(dayInput.value)
 const year = Number(yearInput.value)

birthMonth = month;
birthDay = day;
birthYear = year;

// 月か日が空っぽなら、エラー文
 if(!month || !day) {
   inputError.hidden = false
   return; 
 }

inputError.hidden = true;

// 今日の日付と比べる
const today = new Date()
const isBirthday = month === today.getMonth() +1 && day === today.getDate();

// 誕生日なら風船画面、違ったら時計画面
if(isBirthday){
 inputScreen.classList.add('hidden');
 balloonScreen.classList.remove('hidden');
}else{
  inputScreen.classList.add('hidden');
  clockScreen.classList.remove('hidden');
}
});

// const balloon = document.createElement('div');
// balloon.classList.add('balloon');
// balloon.style.backgroundColor = '#7c8d8';
// balloonArea.appendChild(balloon);

// 風船を押したら、その場所で割れて、ケーキ画面へ
tapBalloon.addEventListener('click',() => {
  const rect = tapBalloon.getBoundingClientRect();
  tapBalloon.style.left = rect.left + 'px';
  tapBalloon.style.top = rect.top + 'px';
  tapBalloon.classList.add('pop');
  setTimeout(() => {
     balloonScreen.classList.add('hidden');
      cakeScreen.classList.remove('hidden');
  }, 900);
});

// ろうそくを押したら、火の光が消えて、文字と紙吹雪が出る
candleBtn.addEventListener('click', () => {
  // flameCover.hidden = false;
  flameGlow.classList.add('hidden');
  setTimeout(() => {
   messageTitle.classList.remove('hidden');
   cakeHint.classList.add('hidden');
   backBtnCake.classList.remove('hidden');
   makeConfetti();
  }, 800);

});

// 紙吹雪を作る係
function makeConfetti(){
  //紙吹雪は80枚
for(let i = 0; i < 80; i++){
 const paper = document.createElement('div');
 paper.classList.add('confetti');
 paper.style.left = Math.random()*100 +'%';
 const colorIndex = Math.floor(Math.random()* confettiColors.length);
 paper.style.backgroundColor = confettiColors[colorIndex];
 paper.style.animationDuration = 2.5 + Math.random() * 2 + 's';
 paper.style.animationDelay = Math.random() * 0.8 + 's';
 confettiArea.appendChild(paper);
}
}

// 時計を押したら、カウントダウン画面へ
const clock = document.querySelector('.clock');
clock.addEventListener('click',() => {
  clockScreen.classList.add('hidden');
  countScreen.classList.remove('hidden');

  updateCountdown();
  setInterval(updateCountdown, 1000);
});

//カウントダウンの数字を入れる場所を取る
const countDays = document.getElementById("countDays");
const countHours = document.getElementById("countHours");
const countMinutes = document.getElementById("countMinutes");
const countSeconds = document.getElementById("countSeconds");
const livedText = document.getElementById("livedText");
const livedDays = document.getElementById("livedDays");
const livedDaysJp = document.getElementById("livedDaysJp");

// カウントダウン計算
function updateCountdown() {
  const now = new Date();
  //次の誕生日
  let nextBirthday = new Date(now.getFullYear(), birthMonth - 1, birthDay);
 // 今年の誕生日が過ぎていたら、来年にする
  if (nextBirthday <= now) {
    nextBirthday = new Date(now.getFullYear() + 1, birthMonth - 1, birthDay);
  }
   // 次の誕生日までの残り時間　１日8640000ミリ秒
  const diff = nextBirthday - now;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  countDays.textContent = days;
  countHours.textContent = hours;
  countMinutes.textContent = minutes;
  countSeconds.textContent = seconds;

  // 人生〇日目！
  if (birthYear) {
    const birthDate = new Date(birthYear, birthMonth - 1, birthDay);
    livedDays.textContent = Math.floor((now - birthDate) / 86400000);
    livedDaysJp.textContent = livedDays.textContent;
    livedText.hidden = false;
  }
}

//戻るボタン
document.querySelectorAll('.back-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    cakeScreen.classList.add('hidden');
    countScreen.classList.add('hidden');
    clockScreen.classList.add('hidden');
    balloonScreen.classList.add('hidden');
    inputScreen.classList.remove('hidden');

    messageTitle.classList.add('hidden');
    cakeHint.classList.remove('hidden');
    backBtnCake.classList.add('hidden');
    flameGlow.classList.remove('hidden');
    confettiArea.innerHTML = '';
    tapBalloon.classList.remove('pop');
    tapBalloon.style.left = '';
    tapBalloon.style.top = '';
    livedText.hidden = true;
  });
});