document.documentElement.classList.remove("no-js");
(function () {
  // ===== Configuração rápida =====
  var WHATSAPP = "5554991480805"; // DDI + DDD + número, só dígitos
  var MENSAGEM = "Olá! Vim pelo site e gostaria de agendar uma visita à Escola Arca de Noé. 😊";

  var waUrl = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(MENSAGEM);
  document.querySelectorAll(".js-wa").forEach(function (a) { a.href = waUrl; });

  // ===== Eventos para o Vercel Web Analytics (cliques de conversão) =====
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-event]");
    if (el && window.va) window.va("event", { name: el.getAttribute("data-event") });
  });

  // ===== Header com sombra ao rolar =====
  var header = document.querySelector(".header");
  var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 10); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ===== Menu mobile =====
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu");
  var setMenu = function (open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // ===== Animação de entrada =====
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ===== Ano no rodapé =====
  document.getElementById("ano").textContent = new Date().getFullYear();
})();
