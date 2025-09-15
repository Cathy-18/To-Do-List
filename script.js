// Select elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create li element
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";
  li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <div>
      <button class="btn btn-sm btn-warning me-2 editBtn">Edit</button>
      <button class="btn btn-sm btn-danger deleteBtn">Delete</button>
      <button class="btn btn-sm btn-secondary toggleBtn">✔</button>
    </div>
  `;

  // Append li to taskList
  taskList.appendChild(li);

  // Clear input field
  taskInput.value = "";

  // Event listeners for buttons
  li.querySelector(".deleteBtn").addEventListener("click", () => {
    li.remove();
  });

  li.querySelector(".toggleBtn").addEventListener("click", () => {
    li.querySelector(".task-text").classList.toggle("completed");
  });

  li.querySelector(".editBtn").addEventListener("click", () => {
    const newTask = prompt("Edit your task:", li.querySelector(".task-text").textContent);
    if (newTask !== null && newTask.trim() !== "") {
      li.querySelector(".task-text").textContent = newTask.trim();
    }
  });
});
