
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedbackForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const message = form.elements["message"].value.trim();

    const errors = [];
    if (name.length < 2) errors.push("Name zu kurz.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Gültige E-Mail erforderlich.");
    if (message.length < 10) errors.push("Nachricht zu kurz.");

    let box = document.querySelector(".errors");
    if (!box) {
      box = document.createElement("div");
      box.className = "errors";
      const ul = document.createElement("ul");
      box.appendChild(ul);
      form.prepend(box);
    }
    const ul = box.querySelector("ul");
    ul.innerHTML = "";

    if (errors.length) {
      e.preventDefault();
      errors.forEach(msg => {
        const li = document.createElement("li");
        li.textContent = msg;
        ul.appendChild(li);
      });
    }
  });
});
