
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


const renderTasks = () => {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center shadow-sm mb-2";
    if(task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="task-btn complete-btn me-2">
          <i class="bi bi-check-circle"></i>
        </button>
        <button class="task-btn delete-btn">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `;

   
    li.querySelector(".complete-btn").addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveAndRender();
    });

   
    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks.splice(index, 1);
      saveAndRender();
    });

    taskList.appendChild(li);
  });
};


const saveAndRender = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
};


const addTask = () => {
  const text = taskInput.value.trim();
  if(!text) return;

  const newTask = {
    text,
    completed: false
  };
  tasks.push(newTask);
  taskInput.value = "";
  saveAndRender();
};


addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if(e.key === "Enter") addTask();
});


renderTasks();
