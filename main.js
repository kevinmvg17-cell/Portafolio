/* ==========================================================
   Portafolio Kevin Mendoza Vargas - lógica del sitio
   ========================================================== */

/* ---------- 1. Fondo de estrellas ---------- */
// Dibuja estrellas pequeñas en un canvas que queda detrás del contenido.
(function estrellas() {
  const canvas = document.createElement("canvas");
  canvas.id = "stars";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");
  let lista = [];

  function crear() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const cantidad = Math.floor((canvas.width * canvas.height) / 9000);
    lista = [];
    for (let i = 0; i < cantidad; i++) {
      lista.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.3 + 0.2,
        a: Math.random(),
        v: Math.random() * 0.015 + 0.003
      });
    }
  }

  function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const e of lista) {
      e.a += e.v;
      const brillo = 0.35 + Math.abs(Math.sin(e.a)) * 0.65;
      ctx.fillStyle = "rgba(255,255,255," + brillo + ")";
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(dibujar);
  }

  window.addEventListener("resize", crear);
  crear();
  // Si la persona prefiere menos movimiento, solo se dibuja una vez.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lista.forEach(e => (e.v = 0));
  }
  dibujar();
})();

/* ---------- 2. Vista detallada de proyectos (modal) ---------- */
const detalles = {
  linea: `
    <h3 id="modal-title">Línea del tiempo animada</h3>
    <p>Presentación interactiva de mi trayectoria personal y académica, pensada para exponerse en pantalla completa.</p>
    <h4>Arquitectura</h4>
    <div class="arch">index.html  (un solo archivo, sin librerías)
 ├─ #stage 1920×1080  → se escala con transform: scale()
 ├─ Datos: arreglo E[] con 13 etapas (año, título, texto, fotos)
 ├─ Fotos: incrustadas en Base64 → funciona sin internet
 └─ Lógica JS
     ├─ go(i)       → pinta la etapa i y anima la entrada
     ├─ setInterval → avance automático cada 5.5 s
     ├─ teclado     → ← → cambian etapa, Espacio pausa
     └─ fit()       → ajusta el escenario a cualquier pantalla</div>
    <h4>Retos técnicos superados</h4>
    <ul>
      <li><b>Que se viera igual en cualquier pantalla:</b> diseñé todo a 1920×1080 y lo escalo con JavaScript según el tamaño de la ventana, centrando el escenario.</li>
      <li><b>Que funcionara sin internet en el salón:</b> comprimí las fotos y las incrusté en Base64 dentro del HTML, así es un solo archivo portátil.</li>
      <li><b>Etapas con varias fotos:</b> la etapa del campo rota 4 fotos dentro del mismo tiempo de la etapa.</li>
    </ul>
    <h4>Resultados</h4>
    <div class="metrics">
      <div class="metric"><b>13</b><span>etapas</span></div>
      <div class="metric"><b>8</b><span>fotos reales</span></div>
      <div class="metric"><b>0</b><span>librerías externas</span></div>
      <div class="metric"><b>1</b><span>archivo portátil</span></div>
    </div>
    <p style="margin-top:1.2rem"><a class="btn btn-small" href="projects/linea-del-tiempo/">Abrir demo</a></p>`,

  camara: `
    <h3 id="modal-title">Instalación de videovigilancia IP</h3>
    <p>Trabajo independiente para un cliente que necesitaba vigilar su propiedad.</p>
    <h4>Cómo quedó el sistema</h4>
    <div class="arch">Cámara IP domo (Wi-Fi, con giro)
   │  alimentación eléctrica
   ▼
Red Wi-Fi del cliente ──► Visualización de la imagen</div>
    <h4>Qué hice</h4>
    <ul>
      <li>Revisé con el cliente el punto con mejor visión del área a vigilar.</li>
      <li>Monté la cámara en el muro y resolví la alimentación eléctrica.</li>
      <li>Conecté la cámara a la red y comprobé que la imagen se viera correctamente.</li>
    </ul>
    <h4>Lo que aprendí</h4>
    <p>A llevar mis conocimientos de soporte y redes a un trabajo real, a cumplir con lo que pide un cliente y a cuidar la seguridad física de un sistema, que también es parte de la ciberseguridad.</p>`
};

const modal = document.getElementById("project-modal");
const modalContent = modal.querySelector(".modal-content");

document.querySelectorAll("[data-modal]").forEach(boton => {
  boton.addEventListener("click", () => {
    modalContent.innerHTML = detalles[boton.dataset.modal];
    modal.showModal();
  });
});

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
// Cerrar al dar clic fuera del contenido.
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* ---------- 3. Formulario de contacto con validación ---------- */
// GitHub Pages no tiene servidor, así que al validar se abre el
// correo de la persona con el mensaje ya escrito (mailto).
const form = document.getElementById("contact-form");
const estado = document.getElementById("form-status");

function mostrarError(campo, texto) {
  const error = campo.parentElement.querySelector(".error");
  error.textContent = texto;
  campo.classList.toggle("invalid", texto !== "");
}

function validar() {
  const nombre = form.nombre;
  const correo = form.correo;
  const mensaje = form.mensaje;
  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let ok = true;

  if (nombre.value.trim().length < 3) {
    mostrarError(nombre, "Escribe tu nombre (mínimo 3 letras).");
    ok = false;
  } else mostrarError(nombre, "");

  if (!patronCorreo.test(correo.value.trim())) {
    mostrarError(correo, "Escribe un correo válido, por ejemplo nombre@dominio.com.");
    ok = false;
  } else mostrarError(correo, "");

  if (mensaje.value.trim().length < 10) {
    mostrarError(mensaje, "El mensaje debe tener al menos 10 caracteres.");
    ok = false;
  } else mostrarError(mensaje, "");

  return ok;
}

// Revisa cada campo cuando la persona sale de él.
["nombre", "correo", "mensaje"].forEach(id => {
  form[id].addEventListener("blur", () => { if (form[id].value) validar(); });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!validar()) {
    estado.textContent = "Revisa los campos marcados.";
    estado.className = "form-status err";
    return;
  }
  const asunto = encodeURIComponent("Contacto desde el portafolio - " + form.nombre.value.trim());
  const cuerpo = encodeURIComponent(form.mensaje.value.trim() + "\n\n" + form.nombre.value.trim() + "\n" + form.correo.value.trim());
  window.location.href = "mailto:kevinmvg17@gmail.com?subject=" + asunto + "&body=" + cuerpo;
  estado.textContent = "¡Listo! Se abrió tu correo con el mensaje para enviarlo.";
  estado.className = "form-status ok";
  form.reset();
});
