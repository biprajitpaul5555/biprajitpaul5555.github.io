/* Biprajit Paul — portfolio interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme: Auto (OS) + Light + Dark, persisted ---------- */
  var THEME_KEY = "bp-theme";
  var root = document.documentElement;
  var mql = window.matchMedia("(prefers-color-scheme: dark)");
  function storedTheme() {
    try { var t = localStorage.getItem(THEME_KEY); return (t === "light" || t === "dark") ? t : "auto"; }
    catch (e) { return "auto"; }
  }
  function effective(t) { return t === "auto" ? (mql.matches ? "dark" : "light") : t; }
  function applyTheme(t) {
    if (t === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", effective(t) === "dark" ? "#0D1622" : "#FAF9F6");
    var next = t === "auto" ? "light" : (t === "light" ? "dark" : "auto");
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-label", "Colour theme: " + t + ". Activate to switch to " + next + ".");
      btn.setAttribute("title", "Theme: " + t + " (click for " + next + ")");
    });
  }
  var current = storedTheme();
  applyTheme(current);
  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      current = current === "auto" ? "light" : (current === "light" ? "dark" : "auto");
      try { if (current === "auto") localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, current); } catch (e) {}
      applyTheme(current);
    });
  });
  if (mql.addEventListener) mql.addEventListener("change", function () { if (current === "auto") applyTheme("auto"); });

  /* ---------- Copy email (fallback when no mail client is registered) ---------- */
  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email");
      var label = btn.querySelector(".copy-label");
      var old = btn.getAttribute("data-default-label") || (label ? label.textContent : "Copy email");
      btn.setAttribute("data-default-label", old);
      function done(ok) {
        if (label) label.textContent = ok ? "Copied!" : "Press Ctrl+C";
        btn.classList.add("is-copied");
        setTimeout(function () { if (label) label.textContent = old; btn.classList.remove("is-copied"); }, 2200);
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = email; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta); done(ok);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, fallback);
      } else fallback();
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    var start = 2026, now = new Date().getFullYear();
    el.textContent = now > start ? start + "–" + now : String(start);
  });

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector(".site-header");
  function onScrollHeader() { if (!header) return; header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScrollHeader, { passive: true }); onScrollHeader();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle"); var panel = document.querySelector(".mobile-panel");
  function closeMenu() { if (!toggle || !panel) return; toggle.setAttribute("aria-expanded", "false"); panel.classList.remove("is-open"); }
  if (toggle && panel) {
    toggle.addEventListener("click", function () { var open = toggle.getAttribute("aria-expanded") === "true"; toggle.setAttribute("aria-expanded", open ? "false" : "true"); panel.classList.toggle("is-open", !open); });
    panel.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    document.addEventListener("click", function (e) { if (panel.classList.contains("is-open") && !panel.contains(e.target) && !toggle.contains(e.target)) closeMenu(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 1020) closeMenu(); });
  }

  /* ---------- Scrollspy ---------- */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[data-spy]"));
  if (spyLinks.length && "IntersectionObserver" in window) {
    var map = {}; spyLinks.forEach(function (a) { var id = a.getAttribute("href").split("#")[1]; var sec = id && document.getElementById(id); if (sec) map[id] = a; });
    var spy = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { spyLinks.forEach(function (a) { a.classList.remove("is-active"); }); var link = map[en.target.id]; if (link) link.classList.add("is-active"); } }); }, { rootMargin: "-38% 0px -55% 0px", threshold: 0 });
    Object.keys(map).forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) { revealEls.forEach(function (el) { el.classList.add("is-visible"); }); }
  else { var ro = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); ro.unobserve(en.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }); revealEls.forEach(function (el) { ro.observe(el); }); }

  /* ---------- Graceful image fallback ---------- */
  function buildFallback(img) {
    if (img.dataset.fbDone) return; img.dataset.fbDone = "1";
    var src = img.getAttribute("src") || ""; var name = src.split("/").pop();
    var box = document.createElement("div"); box.className = "img-fallback"; box.setAttribute("role", "img"); box.setAttribute("aria-label", img.getAttribute("alt") || "Project figure placeholder");
    box.innerHTML = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.5-4.5L7 20"/></svg><span class="t">Project image coming soon</span><span class="f">assets/images/' + name + "</span>";
    img.style.display = "none"; img.parentNode.insertBefore(box, img);
    var btn = img.closest(".shot-btn"); if (btn) { btn.style.cursor = "default"; btn.setAttribute("data-no-lb", "1"); }
  }
  document.querySelectorAll("img[data-fallback]").forEach(function (img) { img.addEventListener("error", function () { buildFallback(img); }); if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) buildFallback(img); });

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img"); var lbCap = lb.querySelector(".lightbox-caption"); var lbCount = lb.querySelector(".lightbox-count");
    var btnClose = lb.querySelector(".lb-close"); var btnPrev = lb.querySelector(".lb-prev"); var btnNext = lb.querySelector(".lb-next");
    var group = [], idx = 0, lastFocus = null;
    function collect() { group = Array.prototype.slice.call(document.querySelectorAll(".shot-btn:not([data-no-lb])")).filter(function (b) { var im = b.querySelector("img"); return im && im.style.display !== "none" && im.naturalWidth > 0; }); }
    function show(i) { if (!group.length) return; idx = (i + group.length) % group.length; var btn = group[idx]; var im = btn.querySelector("img"); var fig = btn.closest("figure"); var cap = fig && fig.querySelector("figcaption"); lbImg.src = im.getAttribute("src"); lbImg.alt = im.getAttribute("alt") || ""; lbCap.textContent = cap ? cap.textContent : (im.getAttribute("alt") || ""); lbCount.textContent = (idx + 1) + " / " + group.length; var single = group.length < 2; btnPrev.style.display = single ? "none" : ""; btnNext.style.display = single ? "none" : ""; }
    function open(btn) { collect(); var i = group.indexOf(btn); if (i < 0) return; lastFocus = document.activeElement; show(i); lb.classList.add("is-open"); document.body.classList.add("lb-lock"); btnClose.focus(); }
    function close() { lb.classList.remove("is-open"); document.body.classList.remove("lb-lock"); lbImg.removeAttribute("src"); if (lastFocus) lastFocus.focus(); }
    document.querySelectorAll(".shot-btn").forEach(function (btn) { btn.addEventListener("click", function () { if (btn.hasAttribute("data-no-lb")) return; open(btn); }); });
    btnClose.addEventListener("click", close); btnPrev.addEventListener("click", function () { show(idx - 1); }); btnNext.addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) { if (!lb.classList.contains("is-open")) return; if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") show(idx - 1); else if (e.key === "ArrowRight") show(idx + 1); else if (e.key === "Tab") { var f = [btnClose, btnPrev, btnNext].filter(function (b) { return b.style.display !== "none"; }); var first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } } });
  }

  /* ---------- Back to top ---------- */
  var toTop = document.querySelector(".to-top");
  if (toTop) { window.addEventListener("scroll", function () { toTop.classList.toggle("is-visible", window.scrollY > 700); }, { passive: true }); toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" }); }); }
})();