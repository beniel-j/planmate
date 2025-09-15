const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const filters = document.querySelectorAll(".filter");

let todos = [];

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text) {
    todos.push({ text, completed: false });
    input.value = "";
    renderTodos();
  }
});

function renderTodos(filter = "all") {
  list.innerHTML = "";
  let filtered = todos;
  if (filter === "active") filtered = todos.filter(t => !t.completed);
  if (filter === "completed") filtered = todos.filter(t => t.completed);

  filtered.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");
    li.innerHTML = `
      <span>${todo.text}</span>
      <div class="todo-actions">
        <i class="fas fa-check" onclick="toggleComplete(${index})"></i>
        <i class="fas fa-pen" onclick="editTodo(${index})"></i>
        <i class="fas fa-trash" onclick="deleteTodo(${index})"></i>
      </div>
    `;
    list.appendChild(li);
  });
}

function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos(getCurrentFilter());
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos(getCurrentFilter());
}

function editTodo(index) {
  const newText = prompt("Edit Task:", todos[index].text);
  if (newText !== null && newText.trim() !== "") {
    todos[index].text = newText.trim();
    renderTodos(getCurrentFilter());
  }
}

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    renderTodos(btn.dataset.filter);
  });
});

function getCurrentFilter() {
  return document.querySelector(".filter.active").dataset.filter;
}

renderTodos();

function updateProgress() {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;

  document.getElementById("task-progress-bar").max = total;
  document.getElementById("task-progress-bar").value = completed;

  document.getElementById("task-progress-text").textContent = `${completed} of ${total} Completed`;
}

function renderTodos(filter = "all") {
  list.innerHTML = "";
  let filtered = todos;

  if (filter === "active") filtered = todos.filter(t => !t.completed);
  if (filter === "completed") filtered = todos.filter(t => t.completed);

  filtered.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");
    li.innerHTML = `
      <span>${todo.text}</span>
      <div class="todo-actions">
        <i class="fas fa-check" onclick="toggleComplete(${index})"></i>
        <i class="fas fa-pen" onclick="editTodo(${index})"></i>
        <i class="fas fa-trash" onclick="deleteTodo(${index})"></i>
      </div>
    `;
    list.appendChild(li);
  });

  updateProgress(); 
}

