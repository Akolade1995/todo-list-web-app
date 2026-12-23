
document.addEventListener("DOMContentLoaded", () => {
    const taskForm = document.getElementById("task-form");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    if (!taskForm || !taskInput || !taskList) {
        console.error("Required HTML elements were not found.");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("educonnect-tasks")) || [];

    function saveTasks() {
        localStorage.setItem("educonnect-tasks", JSON.stringify(tasks));
    }

    function displayTasks() {
        taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.className = task.completed ? "completed" : "";

            const taskText = document.createElement("span");
            taskText.textContent = task.text;

            const completeButton = document.createElement("button");
            completeButton.textContent = task.completed ? "Undo" : "Complete";
            completeButton.type = "button";

            completeButton.addEventListener("click", () => {
                tasks[index].completed = !tasks[index].completed;
                saveTasks();
                displayTasks();
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", () => {
                tasks.splice(index, 1);
                saveTasks();
                displayTasks();
            });

            li.append(taskText, completeButton, deleteButton);
            taskList.appendChild(li);
        });
    }

    taskForm.addEventListener("submit", (event) => {
        alert("Clear button is responding!");
        event.preventDefault();

        const text = taskInput.value.trim();

        if (!text) {
            alert("Please enter a task.");
            return;
        }

        tasks.push({
            text: text,
            completed: false
        });

        saveTasks();
        displayTasks();
        taskInput.value = "";
        taskInput.focus();
    });

    displayTasks();
    const clearCompletedBtn = document.getElementById("clearCompletedBtn");

if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener("click", () => {
        const completedCount = tasks.filter(task => task.completed).length;

        if (completedCount === 0) {
            alert("There are no completed tasks to clear.");
            return;
        }

        if (confirm("Are you sure you want to clear all completed tasks?")) {
            tasks = tasks.filter(task => !task.completed);

            saveTasks();
            displayTasks();
            updateTaskStatistics();

            alert("Completed tasks cleared successfully!");
        }
    });
}
});
                      

function updateTaskStatistics() {
  const tasks = document.querySelectorAll("#taskList li");

  const total = tasks.length;

  const completed = document.querySelectorAll(
    "#taskList li.completed"
  ).length;

  const pending = total - completed;

  document.getElementById("totalTasks").textContent = total;
  document.getElementById("completedTasks").textContent = completed;
  document.getElementById("pendingTasks").textContent = pending;
}

updateTaskStatistics();
