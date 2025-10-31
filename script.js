const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const API_URL = 'api/tasks.php';

let tasks = [];

// Load tasks
async function loadTasks() {
    const res = await fetch(API_URL);
    tasks = await res.json();
    renderTasks();
}

// Render tasks
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task' + (task.completed ? ' completed' : '');

        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''}>
            <span>${task.text}</span>
            <button>Delete</button>
        `;

        // Toggle complete
        li.querySelector('input').addEventListener('change', () => {
            toggleTask(task.id);
        });

        // Delete
        li.querySelector('button').addEventListener('click', () => {
            deleteTask(task.id);
        });

        taskList.appendChild(li);
    });
}

// Add task
async function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'add', text })
    });

    taskInput.value = '';
    loadTasks();
}

// Toggle task
async function toggleTask(id) {
    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'toggle', id })
    });
    loadTasks();
}

// Delete task
async function deleteTask(id) {
    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', id })
    });
    loadTasks();
}

// Event Listeners
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') addTask();
});

// Init
loadTasks();