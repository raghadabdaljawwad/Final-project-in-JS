class Task {
  constructor(text, completed = false) {
    this.text = text;
    this.completed = completed;
  }
}

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const renderTasks = () => {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button class="complete" onclick="toggleTask(${index})">${task.completed ? "Undo" : "Complete"}</button>
        <button class="delete" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
};

addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return;
  tasks.push(new Task(text));
  taskInput.value = "";
  saveTasks();
  renderTasks();
});

window.toggleTask = (index) => {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
};

window.deleteTask = (index) => {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
};

const saveTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

renderTasks();
