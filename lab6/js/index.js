document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todoForm");
  const list = document.getElementById("todoList");
  const template = document.getElementById("task-template");
  const submitBtn = form.querySelector('button[type="submit"]');
  const counterEl = document.getElementById("taskCounter");

  let isEditing = false;
  let editedCard = null;

  const initialTasks = [
    {
      id: 1,
      title: "Реалізувати клон карток через <template>",
      description: "Створити структуру завдання та наповнювати її даними з форми",
      tag: "Навчання",
      deadline: "2026-10-14",
      isDone: false
    },
    {
      id: 2,
      title: "Налаштувати делегування подій у списку",
      description: "Обробити кнопки завершення, редагування та видалення через один обробник",
      tag: "Практика",
      deadline: "2026-10-19",
      isDone: true
    }
  ];

  function refreshStats() {
    if (!counterEl) return;
    const total = list.querySelectorAll(".task-card").length;
    const done = list.querySelectorAll(".task-card--done").length;
    counterEl.textContent = `Усього: ${total} · Готово: ${done}`;
  }

  function resetForm() {
    isEditing = false;
    editedCard = null;
    form.reset();
    submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-save"></use></svg><span>Додати завдання</span>`;
    submitBtn.classList.remove("btn--edit-mode");
    submitBtn.classList.add("btn--primary");
  }

  function appendTask(task) {
    const frag = template.content.cloneNode(true);
    const card = frag.querySelector(".task-card");
    card.dataset.id = String(task.id);
    if (task.isDone) {
      card.classList.add("task-card--done");
      card.querySelector(".task-card__status").textContent = "Виконано";
    }
    card.querySelector(".task-card__title").textContent = task.title;
    card.querySelector(".task-card__tag").textContent = task.tag;
    card.querySelector(".task-card__desc").textContent = task.description;
    card.querySelector(".task-card__deadline").textContent = task.deadline || "Без дати";
    list.prepend(card);
    refreshStats();
  }

  initialTasks.forEach(appendTask);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const data = {
      title: String(fd.get("title") || "").trim(),
      description: String(fd.get("description") || "").trim(),
      tag: String(fd.get("tag") || "Навчання"),
      deadline: String(fd.get("deadline") || "")
    };
    if (!data.title) return;

    if (isEditing && editedCard) {
      editedCard.querySelector(".task-card__title").textContent = data.title;
      editedCard.querySelector(".task-card__desc").textContent = data.description;
      editedCard.querySelector(".task-card__tag").textContent = data.tag;
      editedCard.querySelector(".task-card__deadline").textContent = data.deadline || "Без дати";
      resetForm();
    } else {
      appendTask({ id: Date.now(), ...data, isDone: false });
      form.reset();
    }
  });

  form.addEventListener("reset", resetForm);

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const card = btn.closest(".task-card");
    if (!card) return;

    if (btn.classList.contains("btn--delete")) {
      if (editedCard === card) resetForm();
      card.remove();
      refreshStats();
    } else if (btn.classList.contains("btn--complete")) {
      const done = card.classList.toggle("task-card--done");
      card.querySelector(".task-card__status").textContent = done ? "Виконано" : "Активне";
      refreshStats();
    } else if (btn.classList.contains("btn--edit")) {
      isEditing = true;
      editedCard = card;
      form.elements.title.value = card.querySelector(".task-card__title").textContent;
      form.elements.description.value = card.querySelector(".task-card__desc").textContent;
      form.elements.tag.value = card.querySelector(".task-card__tag").textContent;
      const dl = card.querySelector(".task-card__deadline").textContent;
      form.elements.deadline.value = dl === "Без дати" ? "" : dl;

      submitBtn.innerHTML = `<svg class="btn__icon"><use href="img/sprite.svg#icon-edit"></use></svg><span>Зберегти зміни</span>`;
      submitBtn.classList.remove("btn--primary");
      submitBtn.classList.add("btn--edit-mode");
      form.elements.title.focus();
    }
  });
});
