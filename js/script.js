// ==========================================
// 1. GREETING & REAL-TIME CLOCK
// ==========================================
function updateClockAndGreeting() {
    const now = new Date();
    
    // Format Jam (HH:MM:SS)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;

    // Format Tanggal
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('id-ID', options);

    // Salam berdasarkan waktu + Challenge: Custom Name
    const savedName = localStorage.getItem('userName') || 'User';
    let greetingText = 'Good Morning';
    const currentHour = now.getHours();

    if (currentHour >= 12 && currentHour < 17) {
        greetingText = 'Good Afternoon';
    } else if (currentHour >= 17 && currentHour < 24) {
        greetingText = 'Good Evening';
    } else if (currentHour >= 0 && currentHour < 5) {
        greetingText = 'Good Night';
    }

    document.getElementById('greeting').textContent = `${greetingText}, ${savedName}!`;
}

// Jalankan jam setiap 1 detik
setInterval(updateClockAndGreeting, 1000);
updateClockAndGreeting();


// ==========================================
// 2. FOCUS TIMER (25 MENIT)
// ==========================================
let timerInterval = null;
let totalSeconds = 25 * 60; // 25 menit

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

function updateTimerDisplay() {
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    timerDisplay.textContent = `${minutes}:${seconds}`;
}

startBtn.addEventListener('click', () => {
    if (timerInterval !== null) return; // Mencegah double click start
    
    timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert('Waktu fokus selesai! Istirahat sejenak.');
        }
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    totalSeconds = 25 * 60;
    updateTimerDisplay();
});


// ==========================================
// 3. TO-DO LIST (LOCAL STORAGE + DUPLICATE PREVENTION)
// ==========================================
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveAndRenderTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    todoList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
        `;
        todoList.appendChild(li);
    });
}

// Tambah Tugas
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();

    if (!taskText) return;

    // Challenge: Prevent Duplicate Tasks
    const isDuplicate = tasks.some(task => task.text.toLowerCase() === taskText.toLowerCase());
    if (isDuplicate) {
        alert('Tugas ini sudah ada di daftar!');
        return;
    }

    tasks.push({ text: taskText, completed: false });
    todoInput.value = '';
    saveAndRenderTasks();
});

// Toggle Selesai
window.toggleTask = function(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRenderTasks();
};

// Hapus Tugas
window.deleteTask = function(index) {
    tasks.splice(index, 1);
    saveAndRenderTasks();
};

// Render awal saat halaman dimuat
saveAndRenderTasks();


// ==========================================
// 4. QUICK LINKS (LOCAL STORAGE)
// ==========================================
const linkForm = document.getElementById('link-form');
const linkNameInput = document.getElementById('link-name');
const linkUrlInput = document.getElementById('link-url');
const linksContainer = document.getElementById('links-container');

let links = JSON.parse(localStorage.getItem('quickLinks')) || [
    { name: 'Google', url: 'https://google.com' },
    { name: 'GitHub', url: 'https://github.com' }
];

function saveAndRenderLinks() {
    localStorage.setItem('quickLinks', JSON.stringify(links));
    linksContainer.innerHTML = '';

    links.forEach((link, index) => {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.className = 'link-btn';
        a.innerHTML = `
            ${link.name}
            <button class="remove-link-btn" onclick="deleteLink(event, ${index})">&times;</button>
        `;
        linksContainer.appendChild(a);
    });
}

// Tambah Link
linkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = linkNameInput.value.trim();
    let url = linkUrlInput.value.trim();

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }

    links.push({ name, url });
    linkNameInput.value = '';
    linkUrlInput.value = '';
    saveAndRenderLinks();
});

// Hapus Link
window.deleteLink = function(e, index) {
    e.stopPropagation();
    e.preventDefault();
    links.splice(index, 1);
    saveAndRenderLinks();
};

// Render awal saat halaman dimuat
saveAndRenderLinks();