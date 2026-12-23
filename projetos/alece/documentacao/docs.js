/* ALECE Docs — Roteamento multi-página, TOC dinâmico, busca global ⌘K e cópia */
(function () {
  "use strict";

  var THEME_KEY = "alece_site_theme";

  // 1. Tema claro/escuro
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "light";
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  // 2. Sidebar mobile drawer
  var sbBtn = document.getElementById("mobile-nav-btn");
  var sb = document.getElementById("docs-sidebar");
  var sbBackdrop = document.getElementById("sb-backdrop");
  function setSbOpen(open) {
    if (!sb || !sbBackdrop) return;
    sb.classList.toggle("is-open", open);
    sbBackdrop.classList.toggle("is-open", open);
    if (sbBtn) sbBtn.setAttribute("aria-expanded", String(open));
  }
  if (sbBtn) sbBtn.addEventListener("click", function () { setSbOpen(!sb.classList.contains("is-open")); });
  if (sbBackdrop) sbBackdrop.addEventListener("click", function () { setSbOpen(false); });

  // 3. Roteamento multi-página (Sidebar = páginas; TOC direita = headings da página ativa)
  var pages = Array.prototype.slice.call(document.querySelectorAll(".doc-page[data-page]"));
  var sbLinks = Array.prototype.slice.call(document.querySelectorAll(".sb-links a[data-page]"));
  var tocNav = document.getElementById("toc-nav");
  var bcSection = document.getElementById("bc-section");
  var bcPage = document.getElementById("bc-page");
  var pagerPrev = document.getElementById("pager-prev");
  var pagerNext = document.getElementById("pager-next");
  var activePageId = pages.length ? pages[0].getAttribute("data-page") : "";
  var spyObs = null;

  function buildToc(pageEl) {
    if (!tocNav) return;
    var headings = Array.prototype.slice.call(pageEl.querySelectorAll("h2[id]"));
    if (!headings.length) {
      tocNav.innerHTML = '<span style="padding:4px 12px;font-size:0.8rem;color:var(--muted);">Sem subseções</span>';
      return;
    }
    tocNav.innerHTML = headings
      .map(function (h, i) {
        return '<a href="#' + h.id + '"' + (i === 0 ? ' class="is-active"' : "") + ">" + h.textContent.trim() + "</a>";
      })
      .join("");

    var tocLinks = Array.prototype.slice.call(tocNav.querySelectorAll("a"));
    tocLinks.forEach(function (a) {
      a.addEventListener("click", function (e) {
        var target = document.getElementById(a.getAttribute("href").slice(1));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          tocLinks.forEach(function (l) { l.classList.toggle("is-active", l === a); });
        }
      });
    });

    if (spyObs) spyObs.disconnect();
    spyObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            tocLinks.forEach(function (l) {
              l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id);
            });
          }
        });
      },
      { rootMargin: "-84px 0px -65% 0px", threshold: 0 }
    );
    headings.forEach(function (h) { spyObs.observe(h); });
  }

  function showPage(pageId, scrollTargetId, updateHash) {
    var targetPage = pages.find(function (p) { return p.getAttribute("data-page") === pageId; });
    if (!targetPage) targetPage = pages[0];
    if (!targetPage) return;

    activePageId = targetPage.getAttribute("data-page");
    var idx = pages.indexOf(targetPage);

    pages.forEach(function (p) { p.classList.toggle("is-active", p === targetPage); });
    sbLinks.forEach(function (a) {
      var match = a.getAttribute("data-page") === activePageId;
      a.classList.toggle("is-active", match);
      if (match) {
        var grp = a.closest("details");
        if (grp) grp.open = true;
      }
    });

    if (bcSection) bcSection.textContent = targetPage.getAttribute("data-section") || "Documentação";
    if (bcPage) bcPage.textContent = targetPage.getAttribute("data-title") || activePageId;

    // Atualiza Anterior / Próximo
    if (pagerPrev) {
      if (idx > 0) {
        var prev = pages[idx - 1];
        pagerPrev.style.display = "flex";
        pagerPrev.href = "#" + prev.getAttribute("data-page");
        pagerPrev.querySelector("strong").textContent = "← " + prev.getAttribute("data-title");
        pagerPrev.setAttribute("data-goto", prev.getAttribute("data-page"));
      } else {
        pagerPrev.style.display = "none";
      }
    }
    if (pagerNext) {
      if (idx < pages.length - 1) {
        var next = pages[idx + 1];
        pagerNext.style.display = "flex";
        pagerNext.href = "#" + next.getAttribute("data-page");
        pagerNext.querySelector("strong").textContent = next.getAttribute("data-title") + " →";
        pagerNext.setAttribute("data-goto", next.getAttribute("data-page"));
      } else {
        pagerNext.style.display = "none";
      }
    }

    buildToc(targetPage);
    setSbOpen(false);

    if (updateHash !== false) {
      var newHash = "#" + (scrollTargetId ? activePageId + "/" + scrollTargetId : activePageId);
      if (location.hash !== newHash) history.replaceState(null, "", newHash);
    }

    if (scrollTargetId) {
      var el = document.getElementById(scrollTargetId);
      if (el) setTimeout(function () { el.scrollIntoView({ behavior: "smooth", block: "start" }); }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  sbLinks.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      showPage(a.getAttribute("data-page"), null, true);
    });
  });

  [pagerPrev, pagerNext].forEach(function (btn) {
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var g = btn.getAttribute("data-goto");
      if (g) showPage(g, null, true);
    });
  });

  function routeFromHash() {
    var raw = (location.hash || "").replace(/^#/, "");
    if (!raw) {
      showPage(pages[0] ? pages[0].getAttribute("data-page") : "", null, false);
      return;
    }
    var parts = raw.split("/");
    showPage(parts[0], parts[1] || null, false);
  }
  window.addEventListener("hashchange", routeFromHash);

  // 4. Abas de código
  document.querySelectorAll("[data-code-tabs]").forEach(function (group) {
    var tabs = group.querySelectorAll(".ct-tab");
    var panels = group.querySelectorAll(".ct-panel");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-tab");
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        panels.forEach(function (p) {
          p.classList.toggle("is-active", p.getAttribute("data-panel") === target);
        });
      });
    });
  });

  // 5. Cópia de texto/código
  function copyText(text, btn, original) {
    function done() {
      btn.textContent = "Copiado!";
      setTimeout(function () { btn.textContent = original; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
  }

  document.querySelectorAll(".code-copy-btn").forEach(function (btn) {
    var orig = btn.textContent;
    btn.addEventListener("click", function () {
      var tabsWrap = btn.closest("[data-code-tabs]");
      var codeEl = tabsWrap
        ? tabsWrap.querySelector(".ct-panel.is-active code")
        : (btn.closest(".code-block") ? btn.closest(".code-block").querySelector("code") : null);
      if (codeEl) copyText(codeEl.textContent, btn, orig);
    });
  });

  // 6. Copiar Markdown APENAS da página ativa
  var copyMd = document.getElementById("copy-md-btn");
  if (copyMd) {
    var origMd = copyMd.innerHTML;
    copyMd.addEventListener("click", function () {
      var pageEl = pages.find(function (p) { return p.getAttribute("data-page") === activePageId; });
      if (!pageEl) return;
      var lines = [];
      pageEl.querySelectorAll("h1, h2, h3, p, pre, li").forEach(function (el) {
        if (el.closest(".code-tabs") && el.tagName === "PRE" && !el.closest(".ct-panel.is-active")) return;
        var t = el.textContent.trim();
        if (!t) return;
        if (el.tagName === "H1") lines.push("# " + t + "\n");
        else if (el.tagName === "H2") lines.push("\n## " + t + "\n");
        else if (el.tagName === "H3") lines.push("\n### " + t + "\n");
        else if (el.tagName === "PRE") lines.push("\n```\n" + t + "\n```\n");
        else if (el.tagName === "LI") lines.push("- " + t);
        else lines.push(t + "\n");
      });
      copyText(lines.join("\n"), copyMd, "Copiar Markdown");
      setTimeout(function () { copyMd.innerHTML = origMd; }, 1700);
    });
  }

  // 7. Busca global ⌘K em TODAS as páginas
  var modal = document.getElementById("search-modal");
  var openBtn = document.getElementById("search-open");
  var input = document.getElementById("search-input");
  var results = document.getElementById("search-results");

  var searchIndex = [];
  pages.forEach(function (p) {
    var pid = p.getAttribute("data-page");
    var pTitle = p.getAttribute("data-title");
    var pSec = p.getAttribute("data-section");
    var lead = p.querySelector(".docs-lead");
    searchIndex.push({
      page: pid,
      heading: null,
      title: pTitle,
      desc: pSec + " — " + (lead ? lead.textContent.trim().slice(0, 100) : ""),
      text: (pTitle + " " + p.textContent).toLowerCase()
    });
    p.querySelectorAll("h2[id]").forEach(function (h) {
      searchIndex.push({
        page: pid,
        heading: h.id,
        title: h.textContent.trim(),
        desc: pTitle + " (" + pSec + ")",
        text: (h.textContent + " " + pTitle).toLowerCase()
      });
    });
  });

  function renderResults(q) {
    if (!results) return;
    var query = (q || "").trim().toLowerCase();
    var hits = query
      ? searchIndex.filter(function (it) { return it.text.indexOf(query) !== -1; }).slice(0, 14)
      : searchIndex.filter(function (it) { return !it.heading; });
    if (!hits.length) {
      results.innerHTML = '<div class="sr-empty">Nenhum resultado para "' + query.replace(/</g, "&lt;") + '".</div>';
      return;
    }
    results.innerHTML = hits
      .map(function (it, i) {
        return '<div class="sr-item" data-sr="' + i + '"><strong>' + it.title + '</strong><span>' + it.desc + '</span></div>';
      })
      .join("");
    results.querySelectorAll(".sr-item").forEach(function (el) {
      el.addEventListener("click", function () {
        var item = hits[parseInt(el.getAttribute("data-sr"), 10)];
        closeSearch();
        if (item) showPage(item.page, item.heading, true);
      });
    });
  }

  function openSearch() {
    if (!modal) return;
    modal.classList.add("is-open");
    renderResults("");
    setTimeout(function () { if (input) input.focus(); }, 20);
  }
  function closeSearch() {
    if (!modal) return;
    modal.classList.remove("is-open");
    if (input) input.value = "";
  }

  if (openBtn) openBtn.addEventListener("click", openSearch);
  if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) closeSearch(); });
  if (input) input.addEventListener("input", function () { renderResults(input.value); });
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault(); openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
    }
  });

  routeFromHash();
})();
