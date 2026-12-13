// Get HTML Elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const tasksContainer = document.getElementById("tasksContainer");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

// Backend API URL

const API_URL = "/api/tasks/";

// Display Tasks

function displayTasks(tasks) {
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

        const taskName = document.createElement("span");
        taskName.className = "task-name";
        taskName.textContent = task.name;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed ? "Undo" : "Complete";

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        completeBtn.addEventListener("click", function() {
            toggleTask(task.id);
        });

        deleteBtn.addEventListener("click", function() {
            deleteTask(task.id);
        });

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        taskElement.appendChild(taskName);
        taskElement.appendChild(actions);

        tasksContainer.appendChild(taskElement);
    });

    updateStatistics(tasks);
}

// Get All Tasks

async function getTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        const tasks = await response.json();

        displayTasks(tasks);

    } catch (error) {
        console.error(error);

        tasksContainer.innerHTML = `
            <p class="empty-message">
                Could not load tasks. Please try again.
            </p>
        `;
    }
}

// Add New Task

taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: taskName
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        taskInput.value = "";

        await getTasks();

    } catch (error) {
        console.error(error);
        alert("Could not add task. Please try again.");
    }
});

// Complete or Undo Task

async function toggleTask(taskId) {
    try {
        const response = await fetch(`${API_URL}${taskId}`, {
            method: "PATCH"
        });

        if (!response.ok) {
            throw new Error("Failed to update task");
        }

        await getTasks();

    } catch (error) {
        console.error(error);
        alert("Could not update task.");
    }
}

// Delete Task

async function deleteTask(taskId) {
    try {
        const response = await fetch(`${API_URL}${taskId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        await getTasks();

    } catch (error) {
        console.error(error);
        alert("Could not delete task.");
    }
}

// Update Statistics

function updateStatistics(tasks) {
    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const remaining = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    remainingTasks.textContent = remaining;
}

// Initial Display

getTasks();