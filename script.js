// DOM Elements
const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const focusMode = document.getElementById('focusMode');
const shortBreak = document.getElementById('shortBreak');
const longBreak = document.getElementById('longBreak');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Timer State
let timeLeft = 25 * 60;
let timerId = null;
let currentMode = 'focus';

const modes = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
};

// Functions
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const formatted = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timerDisplay.textContent = formatted;
    document.title = `${formatted} | ZenFocus`;
}

function startTimer() {
    if (timerId) {
        clearInterval(timerId);
        timerId = null;
        startBtn.textContent = 'START';
    } else {
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();
            if (timeLeft === 0) {
                clearInterval(timerId);
                timerId = null;
                startBtn.textContent = 'START';
                alert('Time is up!');
            }
        }, 1000);
        startBtn.textContent = 'PAUSE';
    }
}

function resetTimer() {
    clearInterval(timerId);
    timerId = null;
    timeLeft = modes[currentMode];
    startBtn.textContent = 'START';
    updateDisplay();
}

function switchMode(mode) {
    currentMode = mode;
    timeLeft = modes[mode];
    
    // Update active class
    [focusMode, shortBreak, longBreak].forEach(btn => btn.classList.remove('active'));
    if (mode === 'focus') focusMode.classList.add('active');
    else if (mode === 'short') shortBreak.classList.add('active');
    else if (mode === 'long') longBreak.classList.add('active');

    // Update background color based on mode
    document.body.style.background = mode === 'focus' ? 'var(--bg-focus)' : 'var(--bg-break)';
    
    resetTimer();
}

function addTask() {
    const text = taskInput.value.trim();
    if (text) {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <input type="checkbox">
            <span>${text}</span>
            <button class="btn-secondary" style="margin-left: auto; padding: 0.2rem 0.5rem; background: transparent; border: none; color: var(--text-dim);">×</button>
        `;
        
        const checkbox = li.querySelector('input');
        checkbox.addEventListener('change', () => li.classList.toggle('completed'));
        
        const deleteBtn = li.querySelector('button');
        deleteBtn.addEventListener('click', () => li.remove());

        taskList.appendChild(li);
        taskInput.value = '';
    }
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
resetBtn.addEventListener('click', resetTimer);
focusMode.addEventListener('click', () => switchMode('focus'));
shortBreak.addEventListener('click', () => switchMode('short'));
longBreak.addEventListener('click', () => switchMode('long'));
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// Initial Display
updateDisplay();
