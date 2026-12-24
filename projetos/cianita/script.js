/* Cianita — Interações da página de apresentação (bilíngue PT-BR / EN) */
(function () {
  "use strict";

  function lang() {
    return (window.cianitaI18n && window.cianitaI18n.getLang()) || document.documentElement.getAttribute("data-lang") || "pt-BR";
  }

  // 1. Tema claro/escuro
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "light";
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("cianita_site_theme", next);
      } catch (e) {}
    });
  }

  // 2. Menu mobile
  var toggle = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-nav]");
  function closeMenu() {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  // 3. Barra de progresso
  var scrollBar = document.getElementById("scroll-bar");
  function updateBar() {
    if (!scrollBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    scrollBar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0).toFixed(1) + "%";
  }
  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();

  // 4. Scroll reveal
  var reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && reveals.length) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // 5. Paginação de capturas no Hero (< 01 / 05 >)
  var shotsByLang = {
    "pt-BR": [
      {
        src: "./assets/r42-1360-light-home.png",
        title: "Cofres e navegação limpa",
        desc: "Tela inicial do Cianita em modo claro, voltada para leitura limpa e acesso rápido.",
        isMobile: false
      },
      {
        src: "./assets/r42-1360-dark-home.png",
        title: "Modo escuro confortável",
        desc: "Alternância imediata para leitura confortável em ambientes com pouca luz.",
        isMobile: false
      },
      {
        src: "./assets/r42-1360-light-accounts.png",
        title: "Organização estruturada",
        desc: "Gerencie contextos e permissões de forma direta sem menus escondidos.",
        isMobile: false
      },
      {
        src: "./assets/r42-1360-light-transfers.png",
        title: "Histórico e operações",
        desc: "Fluxo claro com rastreabilidade e validação antes de confirmar alterações.",
        isMobile: false
      },
      {
        src: "./assets/r42-390-light-home.png",
        title: "Experiência móvel responsiva",
        desc: "Layout adaptado para telas de 390 px mantendo acesso rápido aos principais recursos.",
        isMobile: true
      }
    ],
    "en": [
      {
        src: "./assets/r42-1360-light-home.png",
        title: "Vaults & clean navigation",
        desc: "Cianita's light-mode home screen, built for reading clarity, fast access, and zero visual noise.",
        isMobile: false
      },
      {
        src: "./assets/r42-1360-dark-home.png",
        title: "Calibrated dark mode",
        desc: "Instant switch to comfortable low-light reading and writing.",
        isMobile: false
      },
      {
        src: "./assets/r42-1360-light-accounts.png",
        title: "Structured organization",
        desc: "Manage contexts and permissions directly without hidden menus.",
        isMobile: false
      },
      {
        src: "./assets/r42-1360-light-transfers.png",
        title: "History & operations",
        desc: "Clear workflow with full traceability and validation before confirming changes.",
        isMobile: false
      },
      {
        src: "./assets/r42-390-light-home.png",
        title: "Responsive mobile experience",
        desc: "Adapted for 390 px mobile viewports while keeping quick access to every core feature.",
        isMobile: true
      }
    ]
  };

  var sIdx = 0;
  var shotImg = document.getElementById("hero-shot");
  var shotFrame = shotImg ? shotImg.closest(".showcase-frame") : null;
  var shotTitle = document.getElementById("hero-shot-title");
  var shotDesc = document.getElementById("hero-shot-desc");
  var shotCounter = document.getElementById("shot-counter");
  var btnPrev = document.getElementById("shot-prev");
  var btnNext = document.getElementById("shot-next");

  function renderShot(n, animate) {
    var shots = shotsByLang[lang()] || shotsByLang["pt-BR"];
    sIdx = (n + shots.length) % shots.length;
    var s = shots[sIdx];
    if (shotFrame) {
      shotFrame.classList.toggle("is-mobile", Boolean(s.isMobile));
    }
    if (shotImg) {
      if (animate) {
        shotImg.style.opacity = "0.2";
        setTimeout(function () {
          shotImg.src = s.src;
          shotImg.alt = s.title + " — Cianita";
          shotImg.style.opacity = "1";
        }, 130);
      } else {
        shotImg.src = s.src;
        shotImg.alt = s.title + " — Cianita";
      }
    }
    if (shotTitle) shotTitle.textContent = s.title;
    if (shotDesc) shotDesc.textContent = s.desc;
    if (shotCounter) shotCounter.textContent = String(sIdx + 1).padStart(2, "0") + " / " + String(shots.length).padStart(2, "0");
  }
  if (btnPrev) btnPrev.addEventListener("click", function () { renderShot(sIdx - 1, true); });
  if (btnNext) btnNext.addEventListener("click", function () { renderShot(sIdx + 1, true); });

  // 6. Editor Markdown interativo (3 modos)
  var sampleMd = {
    "pt-BR": "# Protocolo de Cofres\n\nO **Cianita** cifra o conteúdo das notas em repouso com **AES-256-GCM** usando chaves derivadas via `HKDF-SHA256` a partir da `APP_KEY`.\n\n## Princípios ativos\n- Isolamento lógico por cofre e subárvore\n- Controle de concorrência com HTTP `409 Conflict`\n- Zero telemetria e deploy em container único\n\n> Cada gravação registra metadados de auditoria no journal transacional.",
    "en": "# Vault Protocol\n\n**Cianita** encrypts note contents at rest using **AES-256-GCM** with keys derived via `HKDF-SHA256` from `APP_KEY`.\n\n## Active principles\n- Logical isolation per vault and subtree\n- Optimistic concurrency control with HTTP `409 Conflict`\n- Zero telemetry and single-container NAS deployment\n\n> Every write records audit metadata in the transactional journal."
  };

  var edBody = document.getElementById("ed-body");
  var edTabs = document.querySelectorAll(".ed-tab");
  var mdInput = document.getElementById("md-input");
  var mdPreview = document.getElementById("md-preview");
  var userEditedMd = false;

  edTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var mode = tab.getAttribute("data-mode");
      edTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (edBody) {
        edBody.classList.remove("is-split", "is-edit", "is-preview");
        edBody.classList.add("is-" + mode);
      }
    });
  });

  function esc(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderMd() {
    if (!mdInput || !mdPreview) return;
    var lines = mdInput.value.split(/\r?\n/);
    var html = [];
    var inList = false;

    function fmt(t) {
      return esc(t)
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/`([^`]+)`/g, "<code>$1</code>");
    }

    lines.forEach(function (line) {
      var trim = line.trim();
      if (!trim) {
        if (inList) { html.push("</ul>"); inList = false; }
        return;
      }
      if (trim.indexOf("- ") === 0) {
        if (!inList) { html.push("<ul>"); inList = true; }
        html.push("<li>" + fmt(trim.slice(2)) + "</li>");
      } else {
        if (inList) { html.push("</ul>"); inList = false; }
        if (trim.indexOf("# ") === 0) {
          html.push("<h1>" + fmt(trim.slice(2)) + "</h1>");
        } else if (trim.indexOf("## ") === 0) {
          html.push("<h2>" + fmt(trim.slice(3)) + "</h2>");
        } else if (trim.indexOf("> ") === 0) {
          html.push("<blockquote>" + fmt(trim.slice(2)) + "</blockquote>");
        } else {
          html.push("<p>" + fmt(trim) + "</p>");
        }
      }
    });
    if (inList) html.push("</ul>");
    mdPreview.innerHTML = html.join("");
  }

  if (mdInput) {
    mdInput.addEventListener("input", function () {
      userEditedMd = true;
      renderMd();
    });
  }

  function syncDynamic() {
    renderShot(sIdx, false);
    if (mdInput && !userEditedMd) {
      mdInput.value = sampleMd[lang()] || sampleMd["pt-BR"];
    }
    renderMd();
  }

  window.addEventListener("site:langchange", syncDynamic);
  syncDynamic();
})();
