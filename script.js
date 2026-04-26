const alarmTimeInput = document.getElementById('alarm-time');
const setBtn = document.getElementById('set-btn');
const cancelBtn = document.getElementById('cancel-btn');
const currentTimeDisplay = document.getElementById('current-time');
const statusDisplay = document.getElementById('status');

let alarmSet = false;
let alarmTriggered = false;
let audioContext;

function updateCurrentTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    currentTimeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
}

function playBeep() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    const ctx = audioContext;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
}

function triggerAlarm() {
    if (!alarmTriggered) {
        alarmTriggered = true;
        statusDisplay.textContent = '🔔 ALARM! ALARM!';
        statusDisplay.classList.add('triggered');
        statusDisplay.classList.remove('active');

        for (let i = 0; i < 5; i++) {
            setTimeout(() => playBeep(), i * 600);
        }
    }
}

function checkAlarm() {
    if (!alarmSet) return;

    const now = new Date();
    const currentTimeString = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const alarmTimeString = alarmTimeInput.value;

    if (currentTimeString === alarmTimeString) {
        triggerAlarm();
    }
}

function setAlarm() {
    if (!alarmTimeInput.value) {
        alert('Please select a time');
        return;
    }

    alarmSet = true;
    alarmTriggered = false;
    const selectedTime = alarmTimeInput.value;
    statusDisplay.textContent = `⏰ Alarm set for ${selectedTime}`;
    statusDisplay.classList.add('active');
    statusDisplay.classList.remove('triggered');

    setBtn.disabled = true;
    cancelBtn.disabled = false;
    alarmTimeInput.disabled = true;
}

function cancelAlarm() {
    alarmSet = false;
    alarmTriggered = false;
    statusDisplay.textContent = 'No alarm set';
    statusDisplay.classList.remove('active', 'triggered');

    setBtn.disabled = false;
    cancelBtn.disabled = true;
    alarmTimeInput.disabled = false;
    alarmTimeInput.value = '';
}

setBtn.addEventListener('click', setAlarm);
cancelBtn.addEventListener('click', cancelAlarm);

alarmTimeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        setAlarm();
    }
});

updateCurrentTime();
setInterval(updateCurrentTime, 1000);
setInterval(checkAlarm, 1000);
