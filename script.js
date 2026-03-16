const STORAGE_KEY = "todo-list-v1";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const count = document.getElementById("todo-count");



let todos = loadTodos();
render();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }







  const todo = { id: Date.now(), text: text, completed: false };

  todos.push(todo);
  input.value = "";
  guardar();
  render();
});

function guardar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadTodos() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}






function render() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    const left = document.createElement("div");
    left.className = "left";



    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.completed) {
      span.classList.add("completada");
    }

    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      guardar();
      render();
    });





    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", () => {
      todos = todos.filter((t) => t.id !== todo.id);
      guardar();
      render();
    });



    left.appendChild(checkbox);
    left.appendChild(span);
    li.appendChild(left);
    li.appendChild(botonEliminar);

    list.appendChild(li);
  });






  const pendingCount = todos.filter((todo) => !todo.completed).length;
  count.textContent = "Pendientes: " + pendingCount;
}
