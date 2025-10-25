
const startBtn = document.getElementById('start_time');
const hourInput = document.getElementById('hour');
const minInput = document.getElementById('min');
const secInput = document.getElementById('sec');


const timers = [];


let activeTimersContainer = document.getElementById('active-timers');
if (!activeTimersContainer) {
    activeTimersContainer = document.createElement('div');
    activeTimersContainer.id = 'active-timers';
    activeTimersContainer.style.display = 'flex';
    activeTimersContainer.style.flexDirection = 'column';
    activeTimersContainer.style.alignItems = 'center';
    activeTimersContainer.style.gap = '10px';
    activeTimersContainer.style.marginTop = '20px';
    document.getElementById('timer').appendChild(activeTimersContainer);
}


function formatTime(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}


function playBeep() {
    const audio = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");
    audio.play();
}


function createTimerCard(hours, minutes, seconds) {
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    if (totalSeconds <= 0) {
        alert("Please enter a valid time greater than 0");
        return;
    }

    
    const setTimeDiv = document.getElementById('set-time');
    const setTimeStyles = window.getComputedStyle(setTimeDiv);

    
    const card = document.createElement('div');

    
    card.style.width = setTimeStyles.width;
    card.style.height = setTimeStyles.height;
    card.style.backgroundColor = setTimeStyles.backgroundColor;
    card.style.borderRadius = setTimeStyles.borderRadius;
    card.style.marginLeft = setTimeStyles.marginLeft;
    card.style.marginRight = setTimeStyles.marginRight;

    
    card.style.paddingTop = setTimeStyles.paddingTop;
    card.style.paddingBottom = setTimeStyles.paddingBottom;
    card.style.paddingLeft = setTimeStyles.paddingLeft || '10px';
    card.style.paddingRight = setTimeStyles.paddingRight || '10px';

    
    card.style.display = 'flex';
    card.style.alignItems = 'center';
    card.style.justifyContent = 'space-between'; 
    card.style.gap = '0'; 
    card.style.color = 'white';
    card.style.boxSizing = 'border-box';

    
    const timeDisplay = document.createElement('span');
    timeDisplay.textContent = formatTime(totalSeconds);
    timeDisplay.style.fontWeight = 'bold';
    timeDisplay.style.fontSize = '16px';
    timeDisplay.style.flexGrow = '1';
    timeDisplay.style.textAlign = 'left';
    timeDisplay.style.marginLeft = '10px'; 

    
    const stopBtn = document.createElement('button');
    stopBtn.textContent = 'Stop';
    stopBtn.style.cursor = 'pointer';
    stopBtn.style.border = 'none';
    stopBtn.style.borderRadius = '5px';
    stopBtn.style.padding = '5px 10px';
    stopBtn.style.backgroundColor = '#EF4444';
    stopBtn.style.color = 'white';
    stopBtn.style.marginRight = '15px'; 

    
    card.appendChild(timeDisplay);
    card.appendChild(stopBtn);
    activeTimersContainer.appendChild(card);

    
    const timerObj = {
        remaining: totalSeconds,
        interval: null,
        card,
        timeDisplay
    };

    
    timerObj.interval = setInterval(() => {
        timerObj.remaining -= 1;
        timerObj.timeDisplay.textContent = formatTime(timerObj.remaining);

        if (timerObj.remaining <= 0) {
            clearInterval(timerObj.interval);
            timerObj.timeDisplay.textContent = '00:00:00';
            card.style.backgroundColor = '#FFEDD5'; // 
            stopBtn.textContent = 'Stop Timer';
            stopBtn.style.backgroundColor = '#3B82F6';
            playBeep();
        }
    }, 1000);

    
    stopBtn.addEventListener('click', () => {
        clearInterval(timerObj.interval);
        card.remove();
        const index = timers.indexOf(timerObj);
        if (index > -1) timers.splice(index, 1);
    });

    timers.push(timerObj);
}


startBtn.addEventListener('click', () => {
    const hor = parseInt(hourInput.value) || 0;
    const mint = parseInt(minInput.value) || 0;
    const send = parseInt(secInput.value) || 0;
    createTimerCard(hor, mint, send);
});
