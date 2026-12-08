import "./scss/style.scss";
import { Todo } from "./models/Todo";
import { TodoRepository } from "./repositories/TodoRepository";
import { ApiTodoRepository } from "./repositories/ApiTodoRepository";

const USER_ID = 9;

document.addEventListener("DOMContentLoaded", () => {
  const repository: TodoRepository = new ApiTodoRepository();
  const mainHeader = document.getElementById("mainHeader");
  if (mainHeader) mainHeader.textContent += ` · Студент #${USER_ID}`;

  const form = document.getElementById("todoForm") as HTMLFormElement;
  const list = document.getElementById("todoList") as HTMLElement;
  const template = document.getElementById("task-template") as HTMLTemplateElement;
  const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
  const loadingIndicator = document.getElementById("loadingIndicator") as HTMLElement;
  const btnAll = document.getElementById("filterAll");
  const btnMine = document.getElementById("filterMine");

  let isEditing = false;
  let currentEditId: string | null = null;
  let allTodos: Todo[] = [];
  let onlyMine = false;

  function formatDate(ts: number | string | undefined): string {
    if (!ts) return "Невідомо";
    const d = new Date(Number(ts) * 1000);
    return isNaN(d.getTime()) ? String(ts) : d.toLocaleDateString("uk-UA");
  }

  function render(): void {
    list.innerHTML = "";
    const filtered = onlyMine
      ? allTodos.filter((item) => Number(item.userId) === USER_ID)
      : allTodos;

    if (!filtered.length) {
      list.innerHTML = `<div class="task-card"><p class="task-card__desc">Записів для цього фільтра поки немає.</p></div>`;
      return;
    }

    filtered.forEach((task) => {
      const frag = template.content.cloneNode(true) as DocumentFragment;
      const el = frag.querySelector(".task-card") as HTMLElement;
      el.dataset.id = String(task.id ?? "");
      if (task.isDone) el.classList.add("task-card--done");
      (el.querySelector(".task-card__id") as HTMLElement).textContent = String(task.id ?? "—");
      (el.querySelector(".task-card__userid") as HTMLElement).textContent = String(task.userId);
      (el.querySelector(".task-card__title") as HTMLElement).textContent = task.title;
      (el.querySelector(".task-card__tag") as HTMLElement).textContent = task.tag || "Загальне";
      (el.querySelector(".task-card__desc") as HTMLElement).textContent = task.description || "";
      (el.querySelector(".task-card__deadline") as HTMLElement).textContent = task.deadline || "Без дати";
      (el.querySelector(".task-card__created") as HTMLElement).textContent = formatDate(task.createdAt);
      (el.querySelector(".task-card__status") as HTMLElement).textContent = task.isDone ? "Виконано" : "Активне";
      list.appendChild(el);
    });
  }

  async function fetchTodos(): Promise<void> {
    loadingIndicator.style.display = "block";
    try {
      allTodos = (await repository.getAll()).reverse();
      render();
    } catch (err) {
      console.error(err);
      alert("Не вдалося завантажити завдання.");
    } finally {
      loadingIndicator.style.display = "none";
    }
  }

  function resetForm(): void {
    isEditing = false;
    currentEditId = null;
    form.reset();
    submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-save"></use></svg><span>Додати завдання</span>`;
    submitBtn.classList.remove("btn--edit-mode");
    submitBtn.classList.add("btn--primary");
  }

  form.addEventListener("submit", async (e: Event) => {
    e.preventDefault();
    const fd = new FormData(form);
    const title = String(fd.get("title") ?? "").trim();
    if (!title) return;

    const payload: Todo = {
      userId: USER_ID,
      title,
      description: String(fd.get("description") ?? "").trim(),
      tag: String(fd.get("tag") ?? "Навчання"),
      deadline: String(fd.get("deadline") ?? ""),
      isDone: false,
    };

    submitBtn.disabled = true;
    try {
      if (isEditing && currentEditId) {
        const existing = allTodos.find((t) => String(t.id) === currentEditId);
        await repository.update(currentEditId, {
          ...payload,
          isDone: existing?.isDone ?? false,
        });
        resetForm();
      } else {
        await repository.add({
          ...payload,
          createdAt: Math.floor(Date.now() / 1000),
        });
        form.reset();
      }
      await fetchTodos();
    } catch (err) {
      console.error(err);
      alert("Помилка збереження.");
    } finally {
      submitBtn.disabled = false;
    }
  });

  form.addEventListener("reset", resetForm);

  list.addEventListener("click", async (e: Event) => {
    const target = e.target as HTMLElement;
    const btn = target.closest(".btn") as HTMLButtonElement | null;
    if (!btn) return;
    const card = btn.closest(".task-card") as HTMLElement | null;
    const id = card?.dataset.id;
    if (!id) return;

    if (btn.classList.contains("btn--delete")) {
      if (!confirm("Видалити це завдання?")) return;
      try {
        await repository.remove(id);
        allTodos = allTodos.filter((t) => String(t.id) !== id);
        render();
      } catch (err) {
        console.error(err);
        alert("Помилка видалення.");
      }
    } else if (btn.classList.contains("btn--complete")) {
      const item = allTodos.find((t) => String(t.id) === id);
      const nextDone = !(item?.isDone);
      try {
        await repository.update(id, { isDone: nextDone });
        if (item) item.isDone = nextDone;
        render();
      } catch (err) {
        console.error(err);
        alert("Помилка оновлення статусу.");
      }
    } else if (btn.classList.contains("btn--edit")) {
      const item = allTodos.find((t) => String(t.id) === id);
      if (!item) return;
      isEditing = true;
      currentEditId = id;
      (form.elements.namedItem("title") as HTMLInputElement).value = item.title;
      (form.elements.namedItem("description") as HTMLTextAreaElement).value = item.description;
      (form.elements.namedItem("tag") as HTMLSelectElement).value = item.tag || "Навчання";
      (form.elements.namedItem("deadline") as HTMLInputElement).value = item.deadline || "";
      submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-edit"></use></svg><span>Оновити завдання</span>`;
      submitBtn.classList.remove("btn--primary");
      submitBtn.classList.add("btn--edit-mode");
    }
  });

  btnAll?.addEventListener("click", () => {
    onlyMine = false;
    btnAll.classList.add("active");
    btnMine?.classList.remove("active");
    render();
  });

  btnMine?.addEventListener("click", () => {
    onlyMine = true;
    btnMine.classList.add("active");
    btnAll?.classList.remove("active");
    render();
  });

  fetchTodos();
});
