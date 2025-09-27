document.addEventListener('DOMContentLoaded', loadTasks);

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');
const taskDateTime = document.getElementById('taskDateTime');

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const text = taskInput.value.trim();
    const dateTime = taskDateTime.value;

    if (text === '') {
        alert('Please enter a task.');
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false,
        dateTime: dateTime
    };

    tasks.push(newTask);
    taskInput.value = '';
    taskDateTime.value = ''; // Clear input fields
    renderTasks();
    saveTasks();
}

function renderTasks() {
    taskList.innerHTML = ''; // Clear the current list

    // Sort tasks (optional: by date/time, incomplete first)
    tasks.sort((a, b) => {
        // Sort incomplete first, then by date/time
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }
        return new Date(a.dateTime) - new Date(b.dateTime);
    });

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        li.dataset.id = task.id; // Store ID on the element

        let taskContent = `<span class="task-text">${task.text}</span>`;
        if (task.dateTime) {
            const date = new Date(task.dateTime).toLocaleString();
            taskContent += `<span class="task-date"> (Due: ${date})</span>`;
        }

        // Action buttons
        const actions = `
            <div class="task-actions">
                <button onclick="toggleComplete(${task.id})">Complete</button>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        li.innerHTML = taskContent + actions;
        taskList.appendChild(li);
    });
}

function toggleComplete(id) {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex > -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed;
        renderTasks();
        saveTasks();
    }
}

function editTask(id) {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex > -1) {
        let newText = prompt('Edit your task:', tasks[taskIndex].text);

        if (newText !== null && newText.trim() !== '') {
            tasks[taskIndex].text = newText.trim();

            // Optional: Allow editing date/time
            let newDateTime = prompt('Edit date and time (YYYY-MM-DDTHH:MM):', tasks[taskIndex].dateTime);
            if (newDateTime !== null) {
                tasks[taskIndex].dateTime = newDateTime;
            }

            renderTasks();
            saveTasks();
        }
    }
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
    saveTasks();
}

function loadTasks() {
    renderTasks();
}

// Initial render when the page loads
loadTasks();