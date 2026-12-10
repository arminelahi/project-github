"use strict";
const inpT = document.querySelector(".Task");
const formEl = document.querySelector("form");
const listEl = document.querySelector(".list");
const countEl = document.querySelector(".count");
let todos = JSON.parse(localStorage.getItem("todos")) || [];

const render = () => {
  listEl.innerHTML = "";
  todos.map((cr) => {
    const liEl = document.createElement("li");
    liEl.className = "flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-xl p-4";
    liEl.innerHTML = `<input type="checkbox" class="w-5 h-5 accent-emerald-500">
      <span class="flex-1 min-w-0 break-words"></span>
      <button aria-label="Delete" class="text-red-400 hover:text-red-300 text-xl"><i class="bx bx-trash"></i></button>`;

    const checkEl = liEl.querySelector("input");
    const spanEl = liEl.querySelector("span");
    spanEl.textContent = cr.title;
    checkEl.checked = cr.done;
    if (cr.done) {
      spanEl.classList.add("line-through", "text-slate-500");
    }

    checkEl.addEventListener("change", () => {
      cr.done = checkEl.checked;
      save();
    });
    liEl.querySelector("button").addEventListener("click", () => {
      todos = todos.filter((todo) => todo.id !== cr.id);
      save();
    });
    listEl.append(liEl);
  });

  const left = todos.filter((todo) => !todo.done).length;
  countEl.textContent = todos.length ? `${left} tasks left` : "No tasks yet. Add your first one";
};

const save = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
  render();
};

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = inpT.value.trim();
  if (!title) return;
  todos.push({ id: Date.now(), title, done: false });
  inpT.value = "";
  save();
});

render();