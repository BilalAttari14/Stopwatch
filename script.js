var minutes = 0;
var seconds = 0;
var milliseconds = 0;
var interval;
var minutesTag = document.getElementById("minutes");
var secondsTag = document.getElementById("seconds");
var millisecondsTag = document.getElementById("milliseconds");
var startBtn = document.querySelector(".start")

function startTimer() {
  startBtn.disabled = true;
  interval = setInterval(updateTime, 10);
}

function stopTimer() {
  clearInterval(interval);
  startBtn.disabled = false;
}

function resetTimer() {
  stopTimer();
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  minutesTag.innerHTML = "00:";
  secondsTag.innerHTML = "00:";
  millisecondsTag.innerHTML = "00";
  startBtn.disabled = false;
}

function updateTime() {
  milliseconds++;

  if (milliseconds > 99) {
    milliseconds = 0;
    seconds++;
  }

  if (seconds >= 59) {
    seconds = 0;
    minutes++;
  }
  millisecondsTag.innerHTML = (milliseconds < 10 ? "0" : "") + milliseconds;
  secondsTag.innerHTML = (seconds < 10 ? "0" : "") + seconds + ":";
  minutesTag.innerHTML = (minutes < 10 ? "0" : "") + minutes + ":";
}