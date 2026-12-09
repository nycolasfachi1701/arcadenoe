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

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===== Header, barra de progresso e parallax leve do céu =====
  var header = document.querySelector(".header");
  var sky = document.querySelector(".hero__sky");
  var ticking = false;
  var onScroll = function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("is-scrolled", y > 10);
      header.style.setProperty("--p", max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);
      if (sky && !reduceMotion && y < window.innerHeight) sky.style.transform = "translateY(" + y * 0.25 + "px)";
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // ===== Contador da nota (0,0 → 5,0) =====
  var counter = document.querySelector("[data-count]");
  var runCounter = function () {
    var target = parseFloat(counter.getAttribute("data-count"));
    var start = null;
    var step = function (t) {
      if (!start) start = t;
      var k = Math.min((t - start) / 1100, 1);
      var eased = 1 - Math.pow(1 - k, 3);
      counter.textContent = (target * eased).toFixed(1).replace(".", ",");
      if (k < 1) requestAnimationFrame(step);
      else counter.closest(".score").classList.add("is-counted");
    };
    requestAnimationFrame(step);
  };

  // ===== Balãozinho do WhatsApp (aparece uma vez, some sozinho) =====
  var wa = document.querySelector(".wa-float");
  if (wa && !reduceMotion) {
    setTimeout(function () { wa.classList.add("show-tip"); }, 3500);
    setTimeout(function () { wa.classList.remove("show-tip"); }, 9500);
  }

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
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-visible");
        io.unobserve(el);
        // depois da entrada, o hover volta a ser rápido
        setTimeout(function () { el.classList.add("is-done"); }, 1100);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });

    if (counter && !reduceMotion) {
      counter.textContent = "0,0";
      var co = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { co.disconnect(); runCounter(); }
      }, { threshold: 0.6 });
      co.observe(counter);
    }
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ===== Ano no rodapé =====
  document.getElementById("ano").textContent = new Date().getFullYear();
})();
