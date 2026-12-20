const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const pilotForm = document.getElementById("pilotForm");
const workEmail = document.getElementById("workEmail");
const formFeedback = document.getElementById("formFeedback");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (pilotForm && workEmail && formFeedback) {
  pilotForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = workEmail.value.trim();
    if (!email) return;
    formFeedback.textContent = `Checklist request noted for ${email}.`;
    pilotForm.reset();
  });
}