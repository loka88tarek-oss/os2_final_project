
// Get HTML Elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const tasksContainer = document.getElementById("tasksContainer");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

// Get saved tasks from LocalStorage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display Tasks

function displayTasks() {
    tasksContainer.innerHTML = "";

    if (tasks.length === 0) {
        tasksContainer.innerHTML = `
            <p class="empty-message">
                No tasks yet. Add your first task!
            </p>
        `;
    }

    tasks.forEach(function(task) {
        const taskElement = document.createElement("div");

        taskElement.className = "task-item";

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        taskElement.innerHTML = `
            <span class="task-name">${task.name}</span>

            <div class="task-actions">
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="delete-btn">Delete</button>
            </div>
        `;

        const completeBtn = taskElement.querySelector(".complete-btn");
        const deleteBtn = taskElement.querySelector(".delete-btn");

        completeBtn.addEventListener("click", function() {
            toggleTask(task.id);
        });

        deleteBtn.addEventListener("click", function() {
            deleteTask(task.id);
        });

        tasksContainer.appendChild(taskElement);
    });

    updateStatistics();
    saveTasks();
}

// Add New Task

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    displayTasks();
});

// Complete or Undo Task

function toggleTask(taskId) {
    tasks.forEach(function(task) {
        if (task.id === taskId) {
            task.completed = !task.completed;
        }
    });

    displayTasks();
}

// Delete Task

function deleteTask(taskId) {
    tasks = tasks.filter(function(task) {
        return task.id !== taskId;
    });

    displayTasks();
}

// Update Statistics

function updateStatistics() {
    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const remaining = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    remainingTasks.textContent = remaining;
}

// Save Tasks

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Initial Display

displayTasks();
