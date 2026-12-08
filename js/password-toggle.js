// Show / hide the password in every field that has a toggle button next to it.
document.querySelectorAll("[data-toggle-password]").forEach((button) => {
  const input = document.getElementById(button.dataset.togglePassword);

  button.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.setAttribute("aria-label", show ? "Скрий паролата" : "Покажи паролата");
    button.classList.toggle("is-visible", show);
  });
});
