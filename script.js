const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add new task
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.className = "task";
  li.innerHTML = `
    <input type="checkbox" class="checkbox">
    <p>${taskText}</p>
    <button class="edit">Edit</button>
    <button class="remove">Remove</button>
  `;
  taskList.appendChild(li);
  taskInput.value = "";
});

// Event delegation for edit, remove, and checkbox
taskList.addEventListener("click", (event) => {
  const target = event.target;
  const taskItem = target.closest("li");

  if (target.classList.contains("edit")) {
    const currentText = taskItem.querySelector("p").textContent;
    const newText = prompt("Edit task:", currentText);
    if (newText !== null && newText.trim() !== "") {
      taskItem.querySelector("p").textContent = newText.trim();
    }
  }

  if (target.classList.contains("remove")) {
    taskItem.remove();
  }

  if (target.classList.contains("checkbox")) {
    const taskText = taskItem.querySelector("p");
    taskText.classList.toggle("completed", target.checked);
  }
});
