(() => {
  const form = document.getElementById("login-form");
  const message = document.getElementById("login-message");
  const button = document.getElementById("login-button");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const rut = document.getElementById("rut").value.trim();
    const password = document.getElementById("password").value;

    if (!rut || !password) {
      message.textContent = "Ingresa tu RUT y contraseña.";
      return;
    }

    // El inicio de sesión real se implementará después de configurar
    // autenticación, sesiones, hash de contraseñas y protección CSRF.
    // No enviar credenciales a una API todavía no asegurada.
    message.textContent =
      "La interfaz está preparada. El inicio de sesión se activará en la etapa de autenticación.";
    button.disabled = true;
    window.setTimeout(() => { button.disabled = false; }, 1200);
  });
})();
