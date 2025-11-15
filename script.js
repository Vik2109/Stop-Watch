"use strict";
let minutes = document.getElementById("minutes");
let second = document.getElementById("second");
let miliSeconds = document.getElementById("miliseconds");
let startBtn = document.querySelector(".btn-start");
let pauseBtn = document.querySelector(".btn-pause");
let resetBtn = document.querySelector(".btn-reset");

let miliSecondsValue = 0;
let secondValue = 0;
let minutesValue = 0;
let interval;

startBtn.addEventListener("click", function () {
  if (interval) return;
  interval = setInterval(function () {
    miliSecondsValue++;
    if (miliSecondsValue === 100) {
      miliSecondsValue = 0;
      secondValue++;
    }
    if (secondValue === 60) {
      secondValue = 0;
      minutesValue++;
    }
    minutes.textContent = minutesValue.toString().padStart(2, "0");
    second.textContent = secondValue.toString().padStart(2, "0");
    miliSeconds.textContent = miliSecondsValue.toString().padStart(2, "0");
  }, 10);
});

pauseBtn.addEventListener("click", function () {
  clearInterval(interval);
  interval = null;
});

resetBtn.addEventListener("click", function () {
  minutesValue = 0;
  minutes.textContent = minutesValue.toString().padStart(2, 0);
  miliSecondsValue = 0;
  miliSeconds.textContent = miliSecondsValue.toString().padStart(2, 0);
  secondValue = 0;
  second.textContent = secondValue.toString().padStart(2, 0);
  clearInterval(interval);
  interval = null;
});
