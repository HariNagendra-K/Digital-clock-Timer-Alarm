const clockTimeE1 = document.querySelector("[data-clock-time]");
// alarm
const alarmTimeInput = document.getElementById("alarm-time");
const alarmsetbtn = document.getElementById("set-alarm");
const alarmclearbtn = document.getElementById("clear-alarm");
const alarmstatusE1 = document.getElementById("alarm-status");

const countdownMinutesInput = document.getElementById("countdown-minutes");
const countdowndisplay = document.getElementById("countdown-display");
const countdownStartBtn = document.getElementById("countdown-start");
const countdownPauseBtn = document.getElementById("countdown-pause");
const countdownResetBtn = document.getElementById("countdown-reset");
const countdownStatusBtn = document.getElementById("countdown-status");

let alarmTime = null;
let alarmRinging = false;

let Timer = null;
let secondsLeft = 0;


const pad = (n) => String(n).padStart(2,"0");

//clock
function updateClock(){
    const now = new Date();
    const hours = pad(now.getHours());
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());

    clockTimeE1.textContent = `${hours}: ${minutes}: ${seconds}`;

    checkAlarm(now);
}
updateClock();
setInterval(updateClock,1000);

//alarm
function checkAlarm(now){
       if(!alarmTime || alarmRinging) return;
    const currentHHMM = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    if(currentHHMM === alarmTime){
        alarmRinging = true;
        alarmstatusE1.textContent = "Alarm Ringing";
        alert("Alarm!");
    }   
}
function setAlarm(){
     if(!alarmTimeInput.value){
        alarmstatusE1.textContent = `pick a time first`;
        return;
     }
     alarmTime = alarmTimeInput.value;
     alarmRinging = false;
     alarmstatusE1.textContent = `Alarm set for ${alarmTime}`;
}
function clearAlarm(){
    alarmTime = null;
    alarmRinging = false;
    alarmstatusE1.textContent = "No alarm has been set";
}
alarmsetbtn.addEventListener("click",setAlarm);
alarmclearbtn.addEventListener("click",clearAlarm);

//timer
//start
countdownStartBtn.addEventListener("click", () => {
    const minutes = Number(countdownMinutesInput.value);

    if (!minutes || minutes <= 0) {
        countdownStatusBtn.textContent = "Enter minutes";
        return;
    }

    secondsLeft = minutes * 60;
    countdownStatusBtn.textContent = "Running";

    clearInterval(Timer);
    Timer = setInterval(() => {
        if (secondsLeft <= 0) {
            clearInterval(Timer);
            countdownStatusBtn.textContent = "Done!";
            countdowndisplay.textContent = "00:00";
            alert("Time up!");
            return;
        }

        secondsLeft--;

        const m = Math.floor(secondsLeft / 60);
        const s = secondsLeft % 60;

        countdowndisplay.textContent =
            String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    }, 1000);
});
countdownPauseBtn.addEventListener("click", () => {
    clearInterval(timer);
    countdownStatusBtn.textContent = "Paused";
});
countdownResetBtn.addEventListener("click", () => {
    clearInterval(timer);
    secondsLeft = 0;
    countdowndisplay.textContent = "00:00";
    countdownStatusBtn.textContent = "Reset";
});
