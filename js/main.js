document.addEventListener("DOMContentLoaded", () => {
  fetch("data/content.json")
    .then((res) => res.json())
    .then((data) => {
      renderContacto(data);
      renderPsicologo(data);
      renderInstagram(data);
      renderModalidades(data);
      renderEspecialidades(data);
      renderProceso(data);
      renderFaq(data);
      initNav();
    })
    .catch((err) => console.error("No se pudo cargar data/content.json", err));

  initNav(); // nav funciona aunque el fetch tarde
});

/* -------------------------------------------------------------
   Utilidad: link de WhatsApp con mensaje predefinido
------------------------------------------------------------- */
function linkWhatsapp(contacto) {
  const texto = encodeURIComponent(contacto.mensajePredefinido || "Hola, quiero pedir un turno.");
  return `https://wa.me/${contacto.whatsapp}?text=${texto}`;
}

/* -------------------------------------------------------------
   Contacto: rellena todos los CTA / links de WhatsApp del sitio
------------------------------------------------------------- */
function renderContacto(data) {
  const { contacto } = data;
  const url = linkWhatsapp(contacto);

  document.querySelectorAll("[data-wa-link]").forEach((el) => (el.href = url));
  document.querySelectorAll("[data-wa-numero]").forEach((el) => (el.textContent = contacto.whatsappVisible));
  document.querySelectorAll("[data-wa-horario]").forEach((el) => (el.textContent = contacto.horarioAtencionTurnos));
  document.querySelectorAll("[data-direccion]").forEach((el) => (el.textContent = contacto.direccion));
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.textContent = contacto.email;
    el.href = `mailto:${contacto.email}`;
  });
}

/* -------------------------------------------------------------
   Datos del psicólogo: nombre, foto, bio, credenciales
------------------------------------------------------------- */
function renderPsicologo(data) {
  const p = data.psicologo;

  document.querySelectorAll("[data-nombre]").forEach((el) => (el.textContent = p.nombre));
  document.querySelectorAll("[data-titulo-profesional]").forEach((el) => (el.textContent = p.titulo));

  document.querySelectorAll("[data-foto]").forEach((el) => {
    const img = document.createElement("img");
    img.src = p.foto;
    img.alt = `Foto de ${p.nombre}`;
    img.onerror = () => {
      img.remove();
      const inicial = document.createElement("div");
      inicial.className = "foto-fallback";
      inicial.textContent = p.nombre
        .split(" ")
        .filter((w) => w.length > 2)
        .slice(0, 2)
        .map((w) => w[0])
        .join("");
      el.appendChild(inicial);
    };
    el.appendChild(img);
  });

  const bioEl = document.querySelector("[data-bio]");
  if (bioEl) {
    bioEl.innerHTML = "";
    p.bio.forEach((parrafo) => {
      const pEl = document.createElement("p");
      pEl.textContent = parrafo;
      bioEl.appendChild(pEl);
    });
  }

  const credEl = document.querySelector("[data-credenciales]");
  if (credEl) {
    credEl.innerHTML = "";
    p.credenciales.forEach((c) => {
      const li = document.createElement("li");
      li.innerHTML = `<i class="bi bi-check-circle-fill"></i><span></span>`;
      li.querySelector("span").textContent = c;
      credEl.appendChild(li);
    });
  }
}

/* -------------------------------------------------------------
   Previsualización de Instagram (tarjeta de perfil clickeable)
------------------------------------------------------------- */
function renderInstagram(data) {
  const ig = data.contacto && data.contacto.instagram;
  if (!ig) return;
  const p = data.psicologo;

  document.querySelectorAll("[data-ig-preview]").forEach((el) => (el.href = ig.url));
  document.querySelectorAll("[data-ig-link]").forEach((el) => (el.href = ig.url));
  document.querySelectorAll("[data-ig-usuario]").forEach((el) => (el.textContent = ig.usuario));
  document.querySelectorAll("[data-ig-usuario-footer]").forEach((el) => (el.textContent = ig.usuario));
  document.querySelectorAll("[data-ig-bio]").forEach((el) => (el.textContent = ig.bioCorta || ""));
  document.querySelectorAll("[data-ig-publicaciones]").forEach((el) => (el.textContent = ig.publicaciones || "0"));
  document.querySelectorAll("[data-ig-seguidores]").forEach((el) => (el.textContent = ig.seguidores || "0"));
  document.querySelectorAll("[data-ig-seguidos]").forEach((el) => (el.textContent = ig.seguidos || "0"));

  document.querySelectorAll("[data-ig-avatar]").forEach((el) => {
    el.innerHTML = "";
    const img = document.createElement("img");
    img.src = p.foto;
    img.alt = `Foto de perfil de Instagram de ${p.nombre}`;
    img.onerror = () => {
      img.remove();
      const inicial = document.createElement("div");
      inicial.className = "foto-fallback";
      inicial.textContent = p.nombre
        .split(" ")
        .filter((w) => w.length > 2)
        .slice(0, 2)
        .map((w) => w[0])
        .join("");
      el.appendChild(inicial);
    };
    el.appendChild(img);
  });

  document.querySelectorAll("[data-ig-grid]").forEach((el) => {
    el.innerHTML = "";
    (ig.fotos || []).slice(0, 6).forEach((src) => {
      const div = document.createElement("div");
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.loading = "lazy";
      img.onerror = () => div.remove();
      div.appendChild(img);
      el.appendChild(div);
    });
  });
}

/* -------------------------------------------------------------
   Modalidades (virtual / presencial)
------------------------------------------------------------- */
function renderModalidades(data) {
  const cont = document.querySelector("[data-modalidades]");
  if (!cont) return;
  cont.innerHTML = "";
  data.modalidades.forEach((m) => {
    const card = document.createElement("article");
    card.className = "modalidad-card";
    card.innerHTML = `
      <i class="bi ${m.icono}"></i>
      <h3></h3>
      <p></p>
    `;
    card.querySelector("h3").textContent = m.titulo;
    card.querySelector("p").textContent = m.descripcion;
    cont.appendChild(card);
  });
}

/* -------------------------------------------------------------
   Especialidades / áreas de abordaje
------------------------------------------------------------- */
function renderEspecialidades(data) {
  const cont = document.querySelector("[data-especialidades]");
  if (!cont) return;
  cont.innerHTML = "";
  data.especialidades.forEach((e) => {
    const card = document.createElement("article");
    card.className = "especialidad-card";
    card.innerHTML = `<i class="bi ${e.icono}"></i><h3></h3><p></p>`;
    card.querySelector("h3").textContent = e.titulo;
    card.querySelector("p").textContent = e.descripcion;
    cont.appendChild(card);
  });
}

/* -------------------------------------------------------------
   Proceso (cómo pedir turno / primera consulta / continuidad)
------------------------------------------------------------- */
function renderProceso(data) {
  const cont = document.querySelector("[data-proceso]");
  if (!cont) return;
  cont.innerHTML = "";
  data.proceso.forEach((paso) => {
    const div = document.createElement("div");
    div.className = "paso";
    div.innerHTML = `<div class="paso-num"></div><h3></h3><p></p>`;
    div.querySelector("h3").textContent = paso.titulo;
    div.querySelector("p").textContent = paso.descripcion;
    cont.appendChild(div);
  });
}

/* -------------------------------------------------------------
   FAQ acordeón
------------------------------------------------------------- */
function renderFaq(data) {
  const cont = document.querySelector("[data-faq]");
  if (!cont) return;
  cont.innerHTML = "";
  data.faq.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "faq-item";
    div.innerHTML = `
      <button class="faq-pregunta" aria-expanded="false" data-idx="${i}">
        <span></span>
        <i class="bi bi-plus-lg"></i>
      </button>
      <div class="faq-respuesta"><p></p></div>
    `;
    div.querySelector(".faq-pregunta span").textContent = item.pregunta;
    div.querySelector(".faq-respuesta p").textContent = item.respuesta;
    cont.appendChild(div);
  });

  cont.querySelectorAll(".faq-pregunta").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const estaAbierto = item.classList.contains("abierto");
      cont.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("abierto"));
      cont.querySelectorAll(".faq-pregunta").forEach((b) => b.setAttribute("aria-expanded", "false"));
      if (!estaAbierto) {
        item.classList.add("abierto");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* -------------------------------------------------------------
   Navegación: menú móvil + sombra al hacer scroll
------------------------------------------------------------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links && !toggle.dataset.bound) {
    toggle.dataset.bound = "true";
    toggle.addEventListener("click", () => {
      const abierto = links.classList.toggle("abierto");
      toggle.setAttribute("aria-expanded", abierto ? "true" : "false");
      toggle.innerHTML = abierto ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("abierto");
        toggle.innerHTML = '<i class="bi bi-list"></i>';
      })
    );
  }

  const nav = document.querySelector(".nav");
  if (nav && !nav.dataset.scrollBound) {
    nav.dataset.scrollBound = "true";
    window.addEventListener("scroll", () => {
      nav.style.boxShadow = window.scrollY > 12
        ? "0 14px 32px -14px rgba(28,36,32,0.28)"
        : "var(--shadow-soft)";
    });
  }
}
