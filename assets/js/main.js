/* ==========================================================================
   LifeDistrict – gemeinsame Logik: Header/Footer, Status, News, Helfer
   ========================================================================== */
(function () {
  "use strict";
  const C = window.LD_CONFIG || {};

  /* ---------- Icons ---------- */
  const I = {
    discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.5 19.5 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.1 0l.5.4c-.6.4-1.3.7-2 1l1.3 2a19.7 19.7 0 0 0 6-3c.5-5.1-.8-9.6-3.5-13.6ZM8.3 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4Zm7.4 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4Z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.1v13.8a1 1 0 0 0 1.5.9l11-6.9a1 1 0 0 0 0-1.7l-11-6.9A1 1 0 0 0 8 5.1Z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5a2.5 2.5 0 0 0 0 5H20"/><path d="M8 7h8M8 11h6"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
  };

  /* ---------- Helfer ---------- */
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = (d) => {
    const x = new Date(d);
    return isNaN(x) ? "" : x.toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" });
  };
  const toast = (msg) => {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2200);
  };
  const connectUrl = () => (C.cfxCode ? "https://cfx.re/join/" + encodeURIComponent(C.cfxCode) : C.discordInvite || "#");

  /* ---------- Header & Footer ---------- */
  const page = document.body.dataset.page || "";
  const navItems = [
    ["index.html", "Start", "home"],
    ["regelwerk.html", "Regelwerk", "regelwerk"],
    ["news.html", "News", "news"]
  ];

  function renderHeader() {
    const el = document.getElementById("site-header");
    if (!el) return;
    el.outerHTML =
      '<header class="site-header"><div class="container nav">' +
      '<a class="brand" href="index.html" aria-label="LifeDistrict Startseite"><img src="assets/img/logo-256.webp" alt="" width="46" height="46"><span class="brand-name">LIFE DISTRICT<small>ROLEPLAY</small></span></a>' +
      '<button class="nav-toggle" aria-label="Menü öffnen" aria-expanded="false" aria-controls="nav-menu">' + I.menu + "</button>" +
      '<div class="nav-menu" id="nav-menu"><ul class="nav-links">' +
      navItems.map(([h, t, k]) => '<li><a href="' + h + '"' + (k === page ? ' class="active" aria-current="page"' : "") + ">" + t + "</a></li>").join("") +
      '</ul><div class="nav-cta"><a class="btn btn-sm btn-ghost" href="' + esc(C.discordInvite) + '" target="_blank" rel="noopener">' + I.discord + 'Discord</a>' +
      '<a class="btn btn-sm btn-gold" href="' + esc(connectUrl()) + '" target="_blank" rel="noopener">' + I.play + "Jetzt spielen</a></div></div>" +
      "</div></header>";

    const btn = document.querySelector(".nav-toggle");
    const menu = document.getElementById("nav-menu");
    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  function renderFooter() {
    const el = document.getElementById("site-footer");
    if (!el) return;
    const socials = Object.entries(C.socials || {}).filter(([, v]) => v);
    el.outerHTML =
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
      '<div><a class="brand" href="index.html"><img src="assets/img/logo-256.webp" alt="" width="46" height="46"><span class="brand-name">LIFE DISTRICT<small>ROLEPLAY</small></span></a>' +
      '<p class="muted" style="margin-top:16px;max-width:380px">Deutscher GTA V Roleplay-Server auf FiveM. Ernsthaftes Roleplay, faire Regeln und eine starke Community – seit 2026.</p></div>' +
      "<div><h4>Navigation</h4><ul>" +
      navItems.map(([h, t]) => '<li><a href="' + h + '">' + t + "</a></li>").join("") +
      "</ul></div>" +
      "<div><h4>Community</h4><ul>" +
      '<li><a href="' + esc(C.discordInvite) + '" target="_blank" rel="noopener">Discord</a></li>' +
      socials.map(([k, v]) => '<li><a href="' + esc(v) + '" target="_blank" rel="noopener">' + k.charAt(0).toUpperCase() + k.slice(1) + "</a></li>").join("") +
      '<li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutz</a></li>' +
      "</ul></div></div>" +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " LifeDistrict Roleplay. Alle Rechte vorbehalten.</span>" +
      "<span>Nicht verbunden mit Rockstar Games oder Take-Two Interactive.</span></div>" +
      "</div></footer>";
  }

  /* ---------- Server-Status ---------- */
  async function loadStatus() {
    const els = document.querySelectorAll("[data-status]");
    if (!els.length) return;
    const set = (online, players, max) => {
      els.forEach((el) => {
        const dot = el.querySelector(".status-dot");
        const txt = el.querySelector(".status-text");
        if (dot) dot.className = "status-dot " + (online === null ? "" : online ? "online" : "offline");
        if (txt) {
          txt.innerHTML = online === null
            ? "Serverstatus wird geladen …"
            : online
              ? "Server online · <strong>" + players + (max ? " / " + max : "") + "</strong> Spieler"
              : "Server derzeit <strong>offline</strong>";
        }
      });
      document.querySelectorAll("[data-players]").forEach((e) => (e.textContent = online ? players : "–"));
    };

    // öffentliche FiveM-Serverliste
    if (C.cfxCode) {
      try {
        const r = await fetch("https://servers-frontend.fivem.net/api/servers/single/" + encodeURIComponent(C.cfxCode));
        if (r.ok) {
          const d = (await r.json()).Data || {};
          return set(true, d.clients || 0, d.sv_maxclients || d.svMaxclients || 0);
        }
        return set(false);
      } catch (e) { /* weiter */ }
    }
    els.forEach((el) => {
      const txt = el.querySelector(".status-text");
      if (txt) txt.innerHTML = "Jetzt im Discord vorbeischauen";
      const dot = el.querySelector(".status-dot");
      if (dot) dot.className = "status-dot online";
    });
  }

  /* ---------- News ---------- */
  async function getNews() {
    try {
      const r = await fetch("data/news.json", { cache: "no-store" });
      if (r.ok) return await r.json();
    } catch (e) { /* leer */ }
    return [];
  }
  const tagClass = (cat) => ({ update: "blue", event: "green", wartung: "red", wichtig: "red" }[String(cat || "").toLowerCase()] || "");

  function newsCard(n, clamp) {
    return (
      '<article class="card news-card' + (clamp ? " clamp" : "") + ' reveal">' +
      '<div class="news-meta"><span class="tag ' + tagClass(n.category) + '">' + esc(n.category || "News") + "</span><time>" + esc(fmtDate(n.date)) + "</time></div>" +
      "<h3>" + esc(n.title) + "</h3>" +
      '<div class="news-body">' + esc(n.body) + "</div>" +
      (n.author ? '<div class="news-meta">— ' + esc(n.author) + "</div>" : "") +
      "</article>"
    );
  }

  async function renderNews() {
    const targets = document.querySelectorAll("[data-news]");
    if (!targets.length) return;
    const news = (await getNews()).sort((a, b) => new Date(b.date) - new Date(a.date));
    targets.forEach((t) => {
      const limit = parseInt(t.dataset.news, 10) || news.length;
      const list = news.slice(0, limit);
      t.innerHTML = list.length
        ? list.map((n) => newsCard(n, limit < news.length || t.dataset.clamp !== undefined)).join("")
        : '<div class="news-empty">Noch keine News vorhanden.</div>';
    });
    observeReveal();
  }

  /* ---------- Reveal ---------- */
  let io;
  function observeReveal() {
    const items = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("in")); return; }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    items.forEach((i) => io.observe(i));
  }

  /* ---------- Links aus der Config ---------- */
  function bindLinks() {
    document.querySelectorAll("[data-link='discord']").forEach((a) => (a.href = C.discordInvite || "#"));
    document.querySelectorAll("[data-link='connect']").forEach((a) => (a.href = connectUrl()));
  }

  window.LD = { I, esc, fmtDate, toast, observeReveal, getNews, newsCard };

  renderHeader();
  renderFooter();
  bindLinks();
  loadStatus();
  renderNews();
  observeReveal();
})();
