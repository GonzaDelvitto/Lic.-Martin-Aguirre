/**
 * Animaciones del sitio.
 * - iniciarHeroEntrada(): anima en secuencia los elementos del hero al cargar la página.
 * - iniciarObservadorReveal(): revela secciones y tarjetas a medida que entran en pantalla,
 *   con stagger automático para los elementos agrupados en [data-reveal-group].
 * Ambas funciones son seguras de llamar varias veces (por ejemplo, después de que
 * main.js o agenda.js inserten contenido dinámico).
 */
window.Animaciones = (function () {
  function iniciarHeroEntrada() {
    const objetivos = document.querySelectorAll("[data-hero-in]");
    objetivos.forEach((el, i) => {
      el.classList.add("hero-in");
      el.style.setProperty("--hero-delay", `${i * 110}ms`);
    });
  }

  function prepararGruposStagger() {
    document.querySelectorAll("[data-reveal-group]").forEach((grupo) => {
      Array.from(grupo.children).forEach((hijo, i) => {
        if (!hijo.classList.contains("reveal")) {
          hijo.classList.add("reveal");
          hijo.style.setProperty("--reveal-delay", `${Math.min(i * 80, 420)}ms`);
        }
      });
    });
  }

  function iniciarObservadorReveal() {
    prepararGruposStagger();

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => observer.observe(el));
  }

  return { iniciarHeroEntrada, iniciarObservadorReveal };
})();

document.addEventListener("DOMContentLoaded", () => {
  window.Animaciones.iniciarHeroEntrada();
  window.Animaciones.iniciarObservadorReveal();
});
