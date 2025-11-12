// --- Cambiar título según género ---
const genreButtons = document.querySelectorAll('.nav h2');
const title = document.querySelector('.aside h1');

genreButtons.forEach(button => {
  button.addEventListener('click', () => {
    title.textContent = button.textContent; // Cambia el texto del título al del género
  });
});

// --- Cambiar botón rentar ---
const rentButtons = document.querySelectorAll('.rent-button');

rentButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = "NO DISPONIBLE";
    btn.style.backgroundColor = "gray";
    btn.disabled = true; // desactiva el botón
  });
});

// --- Alerta inicio de sesión ---
const loginButton = document.querySelector('.b1');
loginButton.addEventListener('click', () => {
  alert("Inicio de sesión exitoso");
});
