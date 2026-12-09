/* ==========================================================================
   LifeDistrict – Regelwerk-Seite (Tabs, Inhaltsverzeichnis, Suche, Deeplinks)
   Deeplink-Format:  regelwerk.html#allgemein-8.2
   ========================================================================== */
(function () {
  "use strict";
  const R = window.LD_RULES;
  const { esc, toast } = window.LD;
  const tabsEl = document.getElementById("book-tabs");
  const tocEl = document.getElementById("toc");
  const contentEl = document.getElementById("rules-content");
  const metaEl = document.getElementById("rules-meta");
  const searchEl = document.getElementById("rule-search");
  const linkIcon = window.LD.I.link;

  let current = R.books[0].id;

  // Text ohne HTML für die Suche
  const plain = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent || ""; };
  R.books.forEach((b) => b.sections.forEach((s) => s.rules.forEach((r) => {
    r._text = (b.title + " " + s.title + " " + r.n + " " + r.t + " " + plain(r.h)).toLowerCase();
  })));

  function renderTabs() {
    tabsEl.innerHTML = R.books.map((b) =>
      '<button class="book-tab" role="tab" aria-selected="' + (b.id === current) + '" data-book="' + b.id + '">' + esc(b.title) + "</button>"
    ).join("");
  }

  // Treffer im Textknoten markieren (ohne HTML zu zerstören)
  function highlight(root, q) {
    if (!q) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    nodes.forEach((n) => {
      if (!re.test(n.nodeValue)) return;
      re.lastIndex = 0;
      const span = document.createElement("span");
      span.innerHTML = esc(n.nodeValue).replace(re, "<mark>$1</mark>");
      n.parentNode.replaceChild(span, n);
    });
  }

  function render() {
    const q = searchEl.value.trim().toLowerCase();
    const books = q ? R.books : R.books.filter((b) => b.id === current);
    let html = "";
    let toc = "";
    let hits = 0;

    books.forEach((b) => {
      const sections = b.sections
        .map((s) => ({ ...s, rules: q ? s.rules.filter((r) => r._text.includes(q)) : s.rules }))
        .filter((s) => s.rules.length);
      if (!sections.length) return;

      if (q) html += '<h2 class="display" style="font-size:20px;margin:8px 0 24px;color:var(--blue-2)">' + esc(b.title) + "</h2>";
      else html += '<div class="rules-intro">' + esc(b.intro) + "</div>";

      sections.forEach((s) => {
        const sid = b.id + "-" + s.id;
        toc += '<li><a href="#' + sid + '" data-target="' + sid + '"><span>' + esc(s.num) + "</span>" + esc(s.title) + "</a></li>";
        html += '<section class="rule-section" id="' + sid + '"><h2><span class="num gold-text">' + esc(s.num) + "</span>" + esc(s.title) + "</h2>";
        s.rules.forEach((r) => {
          hits++;
          const rid = b.id + "-" + r.n;
          html +=
            '<article class="rule" id="' + rid + '">' +
            '<div class="rule-n">' + esc(r.n) + "</div>" +
            "<div><h3>" + esc(r.t) +
            '<button class="copy-link" data-id="' + rid + '" title="Link zu dieser Regel kopieren" aria-label="Link zu ' + esc(r.n) + ' kopieren">' + linkIcon + "</button></h3>" +
            '<div class="rule-body">' + r.h + "</div></div></article>";
        });
        html += "</section>";
      });
    });

    contentEl.innerHTML = hits ? html : '<div class="no-results">Keine Regel gefunden für „' + esc(searchEl.value) + '“.</div>';
    tocEl.innerHTML = toc;
    if (q) highlight(contentEl, q);

    const book = R.books.find((b) => b.id === current);
    metaEl.innerHTML = q
      ? "<span><b>" + hits + "</b> Treffer in allen Regelwerken</span>"
      : "<span>Regelwerk: <b>" + esc(book.title) + "</b></span><span>Version <b>" + esc(R.version) + "</b></span><span>Stand <b>" + esc(R.stand) + "</b></span>";
    tabsEl.style.opacity = q ? ".45" : "1";
    spy();
  }

  // Aktiven Abschnitt im Inhaltsverzeichnis hervorheben
  let spyObs;
  function spy() {
    if (spyObs) spyObs.disconnect();
    if (!("IntersectionObserver" in window)) return;
    const links = tocEl.querySelectorAll("a");
    spyObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.classList.toggle("active", l.dataset.target === e.target.id));
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    contentEl.querySelectorAll(".rule-section").forEach((s) => spyObs.observe(s));
  }

  function openFromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return;
    const book = R.books.find((b) => h === b.id || h.startsWith(b.id + "-"));
    if (!book) return;
    if (book.id !== current || searchEl.value) { current = book.id; searchEl.value = ""; renderTabs(); render(); }
    const el = document.getElementById(h);
    if (el) {
      el.scrollIntoView({ block: "start" });
      el.classList.add("flash");
      setTimeout(() => el.classList.remove("flash"), 2500);
    }
  }

  tabsEl.addEventListener("click", (e) => {
    const t = e.target.closest("[data-book]");
    if (!t) return;
    current = t.dataset.book;
    searchEl.value = "";
    renderTabs();
    render();
    history.replaceState(null, "", "#" + current);
    window.scrollTo({ top: 0 });
  });

  contentEl.addEventListener("click", async (e) => {
    const b = e.target.closest(".copy-link");
    if (!b) return;
    const url = location.origin + location.pathname + "#" + b.dataset.id;
    try { await navigator.clipboard.writeText(url); toast("Link zu § " + b.dataset.id.split("-").pop() + " kopiert"); }
    catch (err) { history.replaceState(null, "", "#" + b.dataset.id); toast("Link in die Adresszeile übernommen"); }
  });

  let t;
  searchEl.addEventListener("input", () => { clearTimeout(t); t = setTimeout(render, 120); });
  window.addEventListener("hashchange", openFromHash);

  renderTabs();
  render();
  openFromHash();
})();
