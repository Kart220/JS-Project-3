document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");

  // Task button click
  addTaskBtn.addEventListener("click", addTask);

  // Adding task on Enter key
  taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      addTask();
    }
  });

  function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center px-3 py-2 mb-2 shadow-sm bg-white rounded";

      li.innerHTML = `
        <span class="task-text flex-grow-1">${taskText}</span>
        <div class="btn-group btn-group-sm">
          <button class="btn btn-outline-success toggle">✔</button>
          <button class="btn btn-outline-danger delete">✖</button>
        </div>
      `;

      taskList.appendChild(li);
      taskInput.value = "";
    }
  }

  // Toggle & Delete 
  taskList.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
      e.target.closest("li").remove();
    } else if (e.target.classList.contains("toggle")) {
      const li = e.target.closest("li");
      li.classList.toggle("completed");
    }
  });
});
