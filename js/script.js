"use strict";

// Filter existing product cards and keep the selected button accessible.
const filters = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll("[data-category]");
filters.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let visible = 0;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    cards.forEach(card => {
      const show = category === "all" || card.dataset.category.split(" ").includes(category);
      card.hidden = !show;
      if (show) visible++;
    });
    document.getElementById("filter-status").textContent = "Показано позицій: " + visible;
  });
});

// Contacts in the prototype are fictional; demonstrate a copy action,
// rather than sending messages to an unverified email address.
const toggle = document.getElementById("contact-toggle");
const panel = document.getElementById("contact-panel");
if (toggle && panel) {
  toggle.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute("aria-expanded", String(!panel.hidden));
  });
}
const copyButton = document.getElementById("copy-email");
if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const email = document.getElementById("contact-email").textContent.trim();
    const status = document.getElementById("copy-status");
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = "Адресу скопійовано.";
    } catch {
      status.textContent = "Скопіюйте адресу вручну: " + email;
    }
  });
}
