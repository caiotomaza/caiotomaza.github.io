/* ALECE Docs — Roteamento multi-página, TOC dinâmico, busca global ⌘K, cópia e i18n (PT-BR / EN) */
(function () {
  "use strict";

  var THEME_KEY = "alece_site_theme";
  var currentLang = "pt-BR";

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
    document.body.classList.toggle("sb-open", open);
    if (sbBtn) sbBtn.setAttribute("aria-expanded", String(open));
  }
  if (sbBtn) sbBtn.addEventListener("click", function () { setSbOpen(!sb.classList.contains("is-open")); });
  if (sbBackdrop) sbBackdrop.addEventListener("click", function () { setSbOpen(false); });

  // 3. Roteamento multi-página
  var pages = Array.prototype.slice.call(document.querySelectorAll(".doc-page[data-page]"));
  var sbLinks = Array.prototype.slice.call(document.querySelectorAll(".sb-links a[data-page]"));
  var sbSummaries = Array.prototype.slice.call(document.querySelectorAll(".sb-group > summary"));
  var tocNav = document.getElementById("toc-nav");
  var tocTitle = document.querySelector(".toc-title");
  var bcSection = document.getElementById("bc-section");
  var bcPage = document.getElementById("bc-page");
  var pagerPrev = document.getElementById("pager-prev");
  var pagerNext = document.getElementById("pager-next");
  var copyMd = document.getElementById("copy-md-btn");
  var searchOpenBtn = document.getElementById("search-open");
  var searchInput = document.getElementById("search-input");
  var vaultLink = document.querySelector('a[download$=".zip"]');
  var footerSpan = document.querySelector(".docs-footer span");
  var footerLink = document.querySelector(".docs-footer a");

  var activePageId = pages.length ? pages[0].getAttribute("data-page") : "";
  var spyObs = null;

  // Snapshot original PT-BR content before any language swap
  var ptSnapshot = {
    title: document.title,
    description: (document.querySelector('meta[name="description"]') || {}).content || "",
    summaries: sbSummaries.map(function (s) { return s.textContent.trim(); }),
    links: {},
    pages: {},
    searchLabel: searchOpenBtn && searchOpenBtn.querySelector("span") ? searchOpenBtn.querySelector("span").textContent : "Buscar na documentação...",
    searchPlaceholder: searchInput ? searchInput.getAttribute("placeholder") : "",
    copyMdHtml: copyMd ? copyMd.innerHTML : "",
    tocTitle: tocTitle ? tocTitle.textContent : "Nesta página",
    prevLabel: pagerPrev && pagerPrev.querySelector("span") ? pagerPrev.querySelector("span").textContent : "Anterior",
    nextLabel: pagerNext && pagerNext.querySelector("span") ? pagerNext.querySelector("span").textContent : "Próximo",
    vaultTitle: vaultLink ? vaultLink.getAttribute("title") : "Download para Vault Cianita",
    footerSpan: footerSpan ? footerSpan.textContent : "",
    footerLink: footerLink ? footerLink.textContent : ""
  };
  sbLinks.forEach(function (a) { ptSnapshot.links[a.getAttribute("data-page")] = a.textContent.trim(); });
  pages.forEach(function (p) {
    var id = p.getAttribute("data-page");
    ptSnapshot.pages[id] = {
      section: p.getAttribute("data-section"),
      title: p.getAttribute("data-title"),
      html: p.innerHTML
    };
  });

  function uiText(key) {
    var en = currentLang === "en";
    var map = {
      copied: en ? "Copied!" : "Copiado!",
      noSub: en ? "No subsections" : "Sem subseções",
      noHit: en ? 'No results for "' : 'Nenhum resultado para "',
      copyMd: en ? "Copy Markdown" : "Copiar Markdown",
      copyCode: en ? "Copy" : "Copiar"
    };
    return map[key] || key;
  }

  function buildToc(pageEl) {
    if (!tocNav) return;
    var headings = Array.prototype.slice.call(pageEl.querySelectorAll("h2[id]"));
    if (!headings.length) {
      tocNav.innerHTML = '<span style="padding:4px 12px;font-size:0.8rem;color:var(--muted);">' + uiText("noSub") + "</span>";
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

    if (bcSection) bcSection.textContent = targetPage.getAttribute("data-section") || "Docs";
    if (bcPage) bcPage.textContent = targetPage.getAttribute("data-title") || activePageId;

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
    } else if (updateHash !== "stay") {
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

  // 4. Abas de código e botões de cópia (re-executável após troca de idioma)
  function copyText(text, btn, original) {
    function done() {
      btn.textContent = uiText("copied");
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

  function bindInteractiveContent() {
    document.querySelectorAll("[data-code-tabs]").forEach(function (group) {
      if (group.__tabsBound) return;
      group.__tabsBound = true;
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

    document.querySelectorAll(".code-copy-btn").forEach(function (btn) {
      if (btn.__copyBound) return;
      btn.__copyBound = true;
      btn.addEventListener("click", function () {
        var orig = btn.textContent;
        var tabsWrap = btn.closest("[data-code-tabs]");
        var codeEl = tabsWrap
          ? tabsWrap.querySelector(".ct-panel.is-active code")
          : (btn.closest(".code-block") ? btn.closest(".code-block").querySelector("code") : null);
        if (codeEl) copyText(codeEl.textContent, btn, orig);
      });
    });
  }

  // 5. Copiar Markdown da página ativa
  if (copyMd) {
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
      var savedHtml = copyMd.innerHTML;
      copyText(lines.join("\n"), copyMd, uiText("copyMd"));
      setTimeout(function () { copyMd.innerHTML = savedHtml; }, 1700);
    });
  }

  // 6. Busca global ⌘K
  var modal = document.getElementById("search-modal");
  var results = document.getElementById("search-results");
  var searchIndex = [];

  function rebuildSearchIndex() {
    searchIndex = [];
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
  }

  function renderResults(q) {
    if (!results) return;
    var query = (q || "").trim().toLowerCase();
    var hits = query
      ? searchIndex.filter(function (it) { return it.text.indexOf(query) !== -1; }).slice(0, 14)
      : searchIndex.filter(function (it) { return !it.heading; });
    if (!hits.length) {
      results.innerHTML = '<div class="sr-empty">' + uiText("noHit") + query.replace(/</g, "&lt;") + '".</div>';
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
    setTimeout(function () { if (searchInput) searchInput.focus(); }, 20);
  }
  function closeSearch() {
    if (!modal) return;
    modal.classList.remove("is-open");
    if (searchInput) searchInput.value = "";
  }

  if (searchOpenBtn) searchOpenBtn.addEventListener("click", openSearch);
  if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) closeSearch(); });
  if (searchInput) searchInput.addEventListener("input", function () { renderResults(searchInput.value); });
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault(); openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
      setSbOpen(false);
    }
  });

  // 7. Aplicação de idioma (PT-BR / EN)
  function applyDocsLang(lang) {
    currentLang = lang === "en" ? "en" : "pt-BR";
    var enData = window.DOCS_EN;

    if (currentLang === "en" && enData) {
      document.title = enData.meta.title;
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", enData.meta.description);
      sbSummaries.forEach(function (s, i) { if (enData.ui.summaries[i]) s.textContent = enData.ui.summaries[i]; });
      sbLinks.forEach(function (a) {
        var pid = a.getAttribute("data-page");
        if (enData.pages[pid]) a.textContent = enData.pages[pid].title;
      });
      pages.forEach(function (p) {
        var pid = p.getAttribute("data-page");
        var pack = enData.pages[pid];
        if (pack) {
          p.setAttribute("data-section", pack.section);
          p.setAttribute("data-title", pack.title);
          p.innerHTML = pack.html;
        }
      });
      if (searchOpenBtn && searchOpenBtn.querySelector("span")) searchOpenBtn.querySelector("span").textContent = enData.ui.searchLabel;
      if (searchInput) searchInput.setAttribute("placeholder", enData.ui.searchPlaceholder);
      if (copyMd) copyMd.innerHTML = '<svg class="ic ic-sm" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> ' + enData.ui.copyMd;
      if (tocTitle) tocTitle.textContent = enData.ui.tocTitle;
      if (pagerPrev && pagerPrev.querySelector("span")) pagerPrev.querySelector("span").textContent = enData.ui.prevLabel;
      if (pagerNext && pagerNext.querySelector("span")) pagerNext.querySelector("span").textContent = enData.ui.nextLabel;
      if (vaultLink) {
        vaultLink.setAttribute("title", enData.ui.vaultTitle);
        vaultLink.setAttribute("aria-label", enData.ui.vaultTitle);
      }
      if (footerSpan) footerSpan.textContent = enData.ui.footerSpan;
      if (footerLink) footerLink.textContent = enData.ui.footerLink;
    } else {
      document.title = ptSnapshot.title;
      var mdPt = document.querySelector('meta[name="description"]');
      if (mdPt) mdPt.setAttribute("content", ptSnapshot.description);
      sbSummaries.forEach(function (s, i) { if (ptSnapshot.summaries[i]) s.textContent = ptSnapshot.summaries[i]; });
      sbLinks.forEach(function (a) {
        var pid = a.getAttribute("data-page");
        if (ptSnapshot.links[pid]) a.textContent = ptSnapshot.links[pid];
      });
      pages.forEach(function (p) {
        var pid = p.getAttribute("data-page");
        var pack = ptSnapshot.pages[pid];
        if (pack) {
          p.setAttribute("data-section", pack.section);
          p.setAttribute("data-title", pack.title);
          p.innerHTML = pack.html;
        }
      });
      if (searchOpenBtn && searchOpenBtn.querySelector("span")) searchOpenBtn.querySelector("span").textContent = ptSnapshot.searchLabel;
      if (searchInput) searchInput.setAttribute("placeholder", ptSnapshot.searchPlaceholder);
      if (copyMd) copyMd.innerHTML = ptSnapshot.copyMdHtml;
      if (tocTitle) tocTitle.textContent = ptSnapshot.tocTitle;
      if (pagerPrev && pagerPrev.querySelector("span")) pagerPrev.querySelector("span").textContent = ptSnapshot.prevLabel;
      if (pagerNext && pagerNext.querySelector("span")) pagerNext.querySelector("span").textContent = ptSnapshot.nextLabel;
      if (vaultLink) {
        vaultLink.setAttribute("title", ptSnapshot.vaultTitle);
        vaultLink.setAttribute("aria-label", ptSnapshot.vaultTitle);
      }
      if (footerSpan) footerSpan.textContent = ptSnapshot.footerSpan;
      if (footerLink) footerLink.textContent = ptSnapshot.footerLink;
    }

    bindInteractiveContent();
    rebuildSearchIndex();
    showPage(activePageId, null, "stay");
  }

  window.addEventListener("site:langchange", function (e) {
    applyDocsLang(e.detail && e.detail.lang ? e.detail.lang : "pt-BR");
  });

  if (window.SiteI18n) {
    window.docsI18n = window.SiteI18n.create({ "pt-BR": {}, "en": {} });
  } else {
    bindInteractiveContent();
    rebuildSearchIndex();
  }

  routeFromHash();
})();
