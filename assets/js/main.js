/* denizcanozcan.com — ortak betik */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Mobil menü */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Footer yılı */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* Kaydırınca beliren öğeler */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Proje filtreleri */
  var filterBtns = document.querySelectorAll(".filter-btn");
  if (filterBtns.length) {
    var items = document.querySelectorAll(".project-list > li");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        items.forEach(function (li) {
          var cats = (li.getAttribute("data-cat") || "").split(" ");
          li.hidden = !(f === "all" || cats.indexOf(f) !== -1);
        });
      });
    });
  }

  /* Galeri lightbox */
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector("p");
    var closeBtn = lb.querySelector(".lightbox-close");
    var lastFocus = null;
    var close = function () { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); if (lastFocus) lastFocus.focus(); };
    document.querySelectorAll("[data-lightbox]").forEach(function (b) {
      b.addEventListener("click", function () {
        lastFocus = b;
        lbImg.src = b.getAttribute("data-lightbox");
        lbImg.alt = b.querySelector("img").alt;
        lbCap.textContent = b.querySelector("img").alt;
        lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
        closeBtn.focus();
      });
    });
    closeBtn.addEventListener("click", close);
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
      /* Odak tuzağı: pencere açıkken Tab arkadaki sayfaya geçmesin */
      if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
    });
  }
})();
