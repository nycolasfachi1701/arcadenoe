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

  // ===== Abertura =====
  var splash = document.querySelector(".splash");
  if (splash && document.documentElement.classList.contains("has-splash")) {
    var closed = false;
    var closeSplash = function () {
      if (closed) return;
      closed = true;
      try { sessionStorage.setItem("arca-abertura", "1"); } catch (e) {}
      var finish = function () {
        document.documentElement.classList.remove("has-splash");
        splash.remove();
      };
      if (reduceMotion) { finish(); return; }
      splash.classList.add("is-leaving");
      // libera as animações do topo enquanto a cortina sobe
      setTimeout(function () { document.documentElement.classList.remove("has-splash"); }, 250);
      setTimeout(function () { splash.remove(); }, 800);
    };
    setTimeout(closeSplash, reduceMotion ? 900 : 2300);
    splash.addEventListener("click", closeSplash);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" || e.key === "Enter") closeSplash(); }, { once: true });
  }

  // ===== Links "#topo" (logo) sempre voltam ao início da página =====
  document.querySelectorAll('a[href="#topo"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    });
  });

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

  // ===== Galeria com lightbox =====
  var lb = document.querySelector(".lightbox");
  var shots = Array.prototype.slice.call(document.querySelectorAll(".g__btn"));
  if (lb && shots.length && typeof lb.showModal === "function") {
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector("figcaption");
    var current = 0;
    var show = function (i) {
      current = (i + shots.length) % shots.length;
      var btn = shots[current];
      lbImg.src = btn.getAttribute("data-full");
      lbImg.alt = btn.querySelector("img").alt;
      lbCap.textContent = btn.getAttribute("data-caption");
      lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = "";
    };
    shots.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        show(i); lb.showModal();
        if (window.va) window.va("event", { name: "galeria_foto", data: { foto: btn.getAttribute("data-caption") } });
      });
    });
    lb.querySelector(".lightbox__close").addEventListener("click", function () { lb.close(); });
    lb.querySelector(".lightbox__nav--prev").addEventListener("click", function () { show(current - 1); });
    lb.querySelector(".lightbox__nav--next").addEventListener("click", function () { show(current + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
    var startX = null;
    lb.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  // ===== Ano no rodapé =====
  document.getElementById("ano").textContent = new Date().getFullYear();
})();
