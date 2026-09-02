/**
 * Reveal-on-scroll para la carta de Aforo.
 *
 * Vainilla, sin dependencias. Observa tarjetas, categorías, ítems y bloques
 * a medida que entran en pantalla y les agrega la clase "is-visible".
 * Respeta prefers-reduced-motion (no observa nada, todo queda visible).
 * Un MutationObserver cubre el contenido que assets/menu-renderer.js arma
 * de forma asíncrona, así no importa el orden en que carguen los scripts.
 */
(function () {
  const SELECTOR =
    ".section-card, .block, .category, .item, .strip, .menu-note, .menu-group";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  const seen = new WeakSet();
  let counter = 0;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
  );

  function observe(root) {
    if (!(root instanceof Element || root instanceof Document)) return;
    root.querySelectorAll(SELECTOR).forEach((node) => {
      if (seen.has(node)) return;
      seen.add(node);
      node.classList.add("reveal");
      node.style.setProperty("--reveal-delay", `${(counter++ % 5) * 55}ms`);
      io.observe(node);
    });
  }

  observe(document);

  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) observe(node);
      });
    }
  }).observe(document.body, { childList: true, subtree: true });
})();
