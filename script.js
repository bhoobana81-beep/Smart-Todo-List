

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalCount = document.getElementById("totalCount");
const activeCount = document.getElementById("activeCount");
const completedCount = document.getElementById("completedCount");

const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");

        li.className = "task-item";
        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <input type="checkbox" data-action="toggle"
                ${task.completed ? "checked" : ""}>

            <span class="task-text"></span>

            <button class="edit-button" data-action="edit">
                Edit
            </button>

            <button class="delete-button" data-action="delete">
                Delete
            </button>
        `;

        li.querySelector(".task-text").textContent = task.text;

        taskList.appendChild(li);
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    totalCount.textContent = tasks.length;

    activeCount.textContent =
        tasks.filter(task => !task.completed).length;

    completedCount.textContent =
        tasks.filter(task => task.completed).length;
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();
});

taskList.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const li = button.closest(".task-item");

    if (!li) {
        return;
    }

    const taskId = li.dataset.id;
    const action = button.dataset.action;

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== taskId);
    }

    if (action === "edit") {
        const task = tasks.find(task => task.id === taskId);

        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null) {
            return;
        }

        if (updatedText.trim() === "") {
            alert("Task cannot be empty!");
            return;
        }

        task.text = updatedText.trim();
    }

    saveTasks();
    displayTasks();
});

taskList.addEventListener("change", function(event) {
    if (event.target.dataset.action !== "toggle") {
        return;
    }

    const li = event.target.closest(".task-item");
    const taskId = li.dataset.id;

    const task = tasks.find(task => task.id === taskId);

    task.completed = event.target.checked;

    saveTasks();
    displayTasks();
});

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });
});

displayTasks();
