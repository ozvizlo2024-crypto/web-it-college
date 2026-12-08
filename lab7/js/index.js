const API_URL = "https://69b11abdadac80b427c3fff2.mockapi.io/api/v1/todoItem";
const USER_ID = 9;

document.addEventListener("DOMContentLoaded", () => {
  const mainHeader = document.getElementById("mainHeader");
  if (mainHeader) mainHeader.textContent += ` · Студент #${USER_ID}`;

  const form = document.getElementById("todoForm");
  const list = document.getElementById("todoList");
  const template = document.getElementById("task-template");
  const submitBtn = form.querySelector('button[type="submit"]');
  const loadingIndicator = document.getElementById("loadingIndicator");
  const btnAll = document.getElementById("filterAll");
  const btnMine = document.getElementById("filterMine");

  let isEditing = false;
  let currentEditId = null;
  let items = [];
  let onlyMine = false;

  function formatDate(ts) {
    if (!ts) return "Невідомо";
    const d = new Date(Number(ts) * 1000);
    return isNaN(d.getTime()) ? String(ts) : d.toLocaleDateString("uk-UA");
  }

  function render() {
    list.innerHTML = "";
    const filtered = onlyMine
      ? items.filter((t) => Number(t.userId) === USER_ID)
      : items;

    if (!filtered.length) {
      list.innerHTML = `<div class="task-card"><p class="task-card__desc">Записів для цього фільтра поки немає.</p></div>`;
      return;
    }

    filtered.forEach((task) => {
      const frag = template.content.cloneNode(true);
      const card = frag.querySelector(".task-card");
      card.dataset.id = task.id;
      if (task.isDone) card.classList.add("task-card--done");
      card.querySelector(".task-card__id").textContent = task.id;
      card.querySelector(".task-card__userid").textContent = task.userId;
      card.querySelector(".task-card__title").textContent = task.title;
      card.querySelector(".task-card__tag").textContent = task.tag || "Загальне";
      card.querySelector(".task-card__desc").textContent = task.description || "";
      card.querySelector(".task-card__deadline").textContent = task.deadline || "Без дати";
      card.querySelector(".task-card__created").textContent = formatDate(task.createdAt);
      card.querySelector(".task-card__status").textContent = task.isDone ? "Виконано" : "Активне";
      list.appendChild(card);
    });
  }

  async function loadTodos() {
    loadingIndicator.style.display = "block";
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      items = (await res.json()).reverse();
      render();
    } catch (err) {
      console.error(err);
      alert("Помилка завантаження завдань з MockAPI.");
    } finally {
      loadingIndicator.style.display = "none";
    }
  }

  function resetForm() {
    isEditing = false;
    currentEditId = null;
    form.reset();
    submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-save"></use></svg><span>Додати завдання</span>`;
    submitBtn.classList.remove("btn--edit-mode");
    submitBtn.classList.add("btn--primary");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const title = String(fd.get("title") || "").trim();
    if (!title) return;

    const payload = {
      userId: USER_ID,
      title,
      description: String(fd.get("description") || "").trim(),
      tag: String(fd.get("tag") || "Навчання"),
      deadline: String(fd.get("deadline") || "")
    };

    submitBtn.disabled = true;
    try {
      if (isEditing && currentEditId) {
        const res = await fetch(`${API_URL}/${currentEditId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("PUT failed");
        resetForm();
      } else {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...payload,
            createdAt: Math.floor(Date.now() / 1000),
            isDone: false
          })
        });
        if (!res.ok) throw new Error("POST failed");
        form.reset();
      }
      await loadTodos();
    } catch (err) {
      console.error(err);
      alert("Не вдалося зберегти завдання.");
    } finally {
      submitBtn.disabled = false;
    }
  });

  form.addEventListener("reset", resetForm);

  list.addEventListener("click", async (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const card = btn.closest(".task-card");
    const id = card?.dataset.id;
    if (!id) return;

    if (btn.classList.contains("btn--delete")) {
      if (!confirm("Видалити це завдання?")) return;
      try {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("DELETE failed");
        items = items.filter((t) => String(t.id) !== String(id));
        render();
      } catch (err) {
        console.error(err);
        alert("Помилка видалення.");
      }
    } else if (btn.classList.contains("btn--complete")) {
      const target = items.find((t) => String(t.id) === String(id));
      const nextDone = !(target && target.isDone);
      try {
        const res = await fetch(`${API_URL}/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isDone: nextDone })
        });
        if (!res.ok) throw new Error("PUT failed");
        if (target) target.isDone = nextDone;
        render();
      } catch (err) {
        console.error(err);
        alert("Помилка оновлення статусу.");
      }
    } else if (btn.classList.contains("btn--edit")) {
      const target = items.find((t) => String(t.id) === String(id));
      if (!target) return;
      isEditing = true;
      currentEditId = id;
      form.elements.title.value = target.title || "";
      form.elements.description.value = target.description || "";
      form.elements.tag.value = target.tag || "Навчання";
      form.elements.deadline.value = target.deadline || "";
      submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-edit"></use></svg><span>Оновити завдання</span>`;
      submitBtn.classList.remove("btn--primary");
      submitBtn.classList.add("btn--edit-mode");
      form.elements.title.focus();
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

  loadTodos();
});
