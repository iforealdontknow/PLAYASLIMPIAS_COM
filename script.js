/* ======================================================
   MENÚ RESPONSIVE
   ------------------------------------------------------
   Abre y cierra el menú en pantallas pequeñas.
====================================================== */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

/* Cierra el menú al hacer clic en un enlace */
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

/* ======================================================
   ANIMACIÓN AL HACER SCROLL
   ------------------------------------------------------
   Hace que los elementos aparezcan suavemente al entrar
   en pantalla.
====================================================== */
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(el => observer.observe(el));

/* ======================================================
   FORMULARIO A WHATSAPP
   ------------------------------------------------------
   Toma los datos del formulario y abre WhatsApp con un
   mensaje ya escrito.
====================================================== */
const whatsappForm = document.getElementById("whatsappForm");

whatsappForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  const texto = `Hola, me gustaría obtener información sobre el Fideicomiso de Recuperación Ambiental para las Playas de La Ceiba.

Nombre: ${nombre}
Teléfono: ${telefono}
Correo: ${correo}
Mensaje: ${mensaje}`;

  const numeroWhatsApp = "50496752084";
  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;

  window.open(url, "_blank");
});