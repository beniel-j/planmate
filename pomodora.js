// DOM References
const timeDisplay = document.getElementById("time-display");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");
const progressCircle = document.getElementById("progress");
const sessionCount = document.getElementById("session-count");
const workInput = document.getElementById("work-duration");
const breakInput = document.getElementById("break-duration");

let isRunning = false;
let isWorkTime = true;
let timerInterval;
let timeLeft; // in seconds
let totalTime; // in seconds
let sessions = 0;
const circleLength = 2 * Math.PI * 90; // r = 90

progressCircle.style.strokeDasharray = circleLength;
progressCircle.style.strokeDashoffset = 0;

// 🔊 Sound 
const endSound = new Audio("https://www.soundjay.com/button/beep-07.wav");

// 🕒 Convert seconds to MM:SS
function formatTime(sec) {
  const mins = Math.floor(sec / 60).toString().padStart(2, '0');
  const secs = (sec % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

// 🔁 Update Timer + Circle
function updateTimer() {
  timeDisplay.textContent = formatTime(timeLeft);

  const progress = (1 - timeLeft / totalTime) * circleLength;
  progressCircle.style.strokeDashoffset = progress;
}

// ✅ Start Timer
function startTimer() {
  if (isRunning) return;
  isRunning = true;

  totalTime = isWorkTime ? workInput.value * 60 : breakInput.value * 60;
  timeLeft = timeLeft || totalTime;

  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      isRunning = false;
      endSound.play();

      if (isWorkTime) {
        sessions++;
        sessionCount.textContent = sessions;
      }

      isWorkTime = !isWorkTime;
      timeLeft = null;
      updateModeUI();
      startTimer(); // auto-start next session
    }
  }, 1000);
  playBeep();
}

// ⏸ Pause
function pauseTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  playBeep();
}

// 🔁 Reset
function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  timeLeft = isWorkTime ? workInput.value * 60 : breakInput.value * 60;
  updateTimer();
  progressCircle.style.strokeDashoffset = 0;
  playBeep();
}

// 🎨 UI Toggle for Work/Break
function updateModeUI() {
  const modeText = isWorkTime ? "Work Time" : "Break Time";
  document.title = `${modeText} - PlanMate`;
  resetTimer();
}

// 🎯 Button Events
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// 🟢 Initial
updateModeUI();
sessionCount.textContent = 0;

function playBeep() {
  if (localStorage.getItem("sound") === "on") {
    document.getElementById("beepSound").play();
  }
}
