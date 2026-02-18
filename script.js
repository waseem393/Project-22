let timer;
let totalTime = 1500; // 25 minutes default
let remainingTime = totalTime;
let isRunning = false;

const timeDisplay = document.getElementById("timeDisplay");
const progressRing = document.getElementById("progressRing");
const sessionCountEl = document.getElementById("sessionCount");

let sessions = localStorage.getItem("pomodoroSessions") || 0;
sessionCountEl.innerText = sessions;

const circumference = 2 * Math.PI * 100;
progressRing.style.strokeDasharray = circumference;

function setMode(minutes) {
  totalTime = minutes * 60;
  remainingTime = totalTime;
  updateDisplay();
  updateProgress();
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;

  timer = setInterval(() => {
    remainingTime--;
    updateDisplay();
    updateProgress();

    if (remainingTime <= 0) {
      clearInterval(timer);
      isRunning = false;
      document.getElementById("alarmSound").play();

      if (totalTime === 1500) {
        sessions++;
        localStorage.setItem("pomodoroSessions", sessions);
        sessionCountEl.innerText = sessions;
      }
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  remainingTime = totalTime;
  updateDisplay();
  updateProgress();
}

function updateDisplay() {
  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;
  timeDisplay.innerText =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

function updateProgress() {
  const progress = remainingTime / totalTime;
  progressRing.style.strokeDashoffset =
    circumference * (1 - progress);
}

updateDisplay();
updateProgress();
