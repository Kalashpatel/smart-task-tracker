
const form = document.querySelector(".task-input form");
const title = document.getElementById("title");
const description = document.getElementById("Discription"); // optional
const category = document.getElementById("category");
const date = document.getElementById("date");
const status = document.getElementById("status");

const taskListContainer = document.querySelector(".task-list"); // where tasks will appear
const totalTaskEl = document.getElementById("total-task");
const completedTaskEl = document.getElementById("completed-task");
const pendingTaskEl = document.getElementById("pending-task");
const overdueTaskEl = document.getElementById("overdue-task");

let tasks = [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    let messages = [];

    if (title.value.trim() === "") {
        isValid = false;
        messages.push("Title is required.");
    }

    if (category.value.trim() === "") {
        isValid = false;
        messages.push("Category is required.");
    }

    if (date.value === "") {
        isValid = false;
        messages.push("Please select a due date.");
    } else {
        const today = new Date();
        const selectedDate = new Date(date.value);
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
            isValid = false;
            messages.push("Due date cannot be in the past.");
        }
    }

    if (status.value.trim() === "") {
        isValid = false;
        messages.push("Please select a status.");
    }

    if (!isValid) {
        alert(messages.join("\n"));
        return;
    }

    // Create task object
    const task = {
        id: Date.now(),
        title: title.value.trim(),
        description: description.value.trim(),
        category: category.value.trim(),
        dueDate: date.value,
        status: status.value
    };

    tasks.push(task);
    updateTaskList();
    updateDashboard();

    alert("✅ Task added successfully!");
    form.reset();
});

function updateTaskList() {
    const listSection = taskListContainer;
    listSection.innerHTML = "<h3>Task List</h3>";

    if (tasks.length === 0) {
        listSection.innerHTML += "<p>No tasks available</p>";
        return;
    }

    tasks.forEach(task => {
        const taskItem = document.createElement("div");
        taskItem.classList.add("task-card");

        const taskDetails = document.createElement("div");
        taskDetails.classList.add("task-details");
        taskDetails.innerHTML = `
            <h4>${task.title}</h4>
            <p>${task.description || ""}</p>
            <small>Category: ${task.category} | Due: ${task.dueDate}</small>
        `;

        const taskActions = document.createElement("div");
        taskActions.classList.add("task-actions");

        const statusBadge = document.createElement("span");
        statusBadge.classList.add("status-badge");
        if (task.status === "Completed") {
            statusBadge.textContent = "Completed";
            statusBadge.classList.add("status-completed");
        } else {
            statusBadge.textContent = "Pending";
            statusBadge.classList.add("status-pending");
        }

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.status === "Completed" ? "Mark Pending" : "Complete";
        completeBtn.classList.add("complete");
        completeBtn.addEventListener("click", () => {
            task.status = task.status === "Completed" ? "Pending" : "Completed";
            updateTaskList();
            updateDashboard();
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit");
        editBtn.addEventListener("click", () => {
            title.value = task.title;
            description.value = task.description;
            category.value = task.category;
            date.value = task.dueDate;
            status.value = task.status;

            tasks = tasks.filter(t => t.id !== task.id);
            updateTaskList();
            updateDashboard();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete");
        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            updateTaskList();
            updateDashboard();
        });

        taskActions.appendChild(statusBadge);
        taskActions.appendChild(completeBtn);
        taskActions.appendChild(editBtn);
        taskActions.appendChild(deleteBtn);

        taskItem.appendChild(taskDetails);
        taskItem.appendChild(taskActions);
        listSection.appendChild(taskItem);
    });
}

function updateDashboard() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let total = tasks.length;
    let completed = tasks.filter(t => t.status === "Completed").length;
    let pending = tasks.filter(t => t.status === "Pending").length;
    let overdue = tasks.filter(t => new Date(t.dueDate) < today && t.status === "Pending").length;

    totalTaskEl.textContent = total;
    completedTaskEl.textContent = completed;
    pendingTaskEl.textContent = pending;
    overdueTaskEl.textContent = overdue;
}
