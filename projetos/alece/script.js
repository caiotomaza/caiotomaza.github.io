/* ALECE — Interações da página de apresentação (bilíngue PT-BR / EN) */
(function () {
  "use strict";

  function lang() {
    return (window.aleceI18n && window.aleceI18n.getLang()) || document.documentElement.getAttribute("data-lang") || "pt-BR";
  }

  // 1. Alternância de tema claro/escuro
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || "light";
      var next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("alece_site_theme", next);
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
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  // 3. Barra de progresso de rolagem
  var scrollBar = document.getElementById("scroll-bar");
  function updateScrollBar() {
    if (!scrollBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    scrollBar.style.width = pct.toFixed(1) + "%";
  }
  window.addEventListener("scroll", updateScrollBar, { passive: true });
  updateScrollBar();

  // 4. Reveal ao rolar
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach(function (el) {
      obs.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // 5. Abas segmentadas por perfil
  var personasByLang = {
    "pt-BR": {
      individual: {
        img: "./assets/painel-390.png",
        alt: "Prévia do ALECE para uso individual",
        isDesktop: false,
        kpiDesc: "Meta inicial sugerida para autonomia financeira, editável por perfil a qualquer momento.",
        kpiVal: "9 meses",
        items: [
          ["01", "Clareza mensal em segundos", "Abra o painel e veja imediatamente o saldo disponível, as pendências da competência e o valor livre projetado."],
          ["02", "Simulação sem sujar o histórico", "Teste compras parceladas ou imprevistos no simulador antes de assumir o compromisso no mundo real."],
          ["03", "Privacidade no seu computador", "Sem conta em nuvem, sem login obrigatório e sem enviar extratos bancários para servidores de terceiros."]
        ]
      },
      familia: {
        img: "./assets/real-despesas-escura.webp",
        alt: "Controle de despesas familiares no ALECE",
        isDesktop: true,
        kpiDesc: "Despesas classificadas por finalidade evitam conflito entre contas fixas e gastos variáveis.",
        kpiVal: "3 classes",
        items: [
          ["01", "Visão compartilhada na rede local", "Suba o servidor local e acesse o mesmo painel de qualquer computador ou celular da casa."],
          ["02", "Essenciais, Estratégicas e Discricionárias", "Separe moradia e mercado de objetivos de longo prazo e lazer sem misturar prioridades."],
          ["03", "Faturas e parcelas sem duplicidade", "Cada compra no cartão é contabilizada uma única vez, mantendo o orçamento real sob controle."]
        ]
      },
      nas: {
        img: "./assets/real-backup-clara.webp",
        alt: "Backup automático e restauração do ALECE em servidor doméstico ou Docker",
        isDesktop: true,
        kpiDesc: "Rotação automática de cópias diárias e backup preventivo antes de qualquer restauração.",
        kpiVal: "3 dias",
        items: [
          ["01", "Container leve em Go + SQLite", "Rode continuamente no ZimaOS, NAS ou VPS doméstica com baixo consumo de memória e disco."],
          ["02", "Backup rotativo e auditável", "Cópias automáticas diárias em pasta persistente e logs append-only no formato AAAA-MM-DD-HH-MM.log."],
          ["03", "Leitor Python sob demanda", "Importação de documentos estruturados isolada em ferramenta auxiliar, sem pesar no servidor principal."]
        ]
      }
    },
    "en": {
      individual: {
        img: "./assets/painel-390.png",
        alt: "ALECE preview for individual use",
        isDesktop: false,
        kpiDesc: "Suggested starting target for financial autonomy, editable per profile at any time.",
        kpiVal: "9 months",
        items: [
          ["01", "Monthly clarity in seconds", "Open the dashboard and immediately see your available balance, pending obligations, and projected free cash."],
          ["02", "Simulate without polluting history", "Test installments or unexpected costs in the simulator before committing in real life."],
          ["03", "Absolute privacy on your desktop", "No cloud account, no forced login, and no uploading bank statements to third-party servers."]
        ]
      },
      familia: {
        img: "./assets/real-despesas-escura.webp",
        alt: "Household expense management in ALECE",
        isDesktop: true,
        kpiDesc: "Expenses grouped by purpose prevent friction between fixed bills and flexible spending.",
        kpiVal: "3 tiers",
        items: [
          ["01", "Shared visibility on your LAN", "Run the local server and access the same dashboard from any computer or phone at home."],
          ["02", "Essential, Strategic, and Discretionary", "Keep housing and groceries separate from long-term goals and leisure without mixing priorities."],
          ["03", "Statements and installments without double counting", "Every credit card purchase is counted once, keeping the real household budget accurate."]
        ]
      },
      nas: {
        img: "./assets/real-backup-clara.webp",
        alt: "ALECE automated backup and restore on a home server or Docker",
        isDesktop: true,
        kpiDesc: "Automatic daily backup rotation and a pre-restore safety snapshot before every recovery.",
        kpiVal: "3 days",
        items: [
          ["01", "Lightweight Go + SQLite container", "Run continuously on ZimaOS, NAS, or a home server with minimal RAM and disk footprint."],
          ["02", "Rotating, auditable backups", "Automated daily backups in a persistent folder plus append-only logs named YYYY-MM-DD-HH-MM.log."],
          ["03", "On-demand Python parser", "Structured document import isolated in a helper tool so the main server stays lean."]
        ]
      }
    }
  };

  var currentPersona = "individual";
  var tabs = document.querySelectorAll(".seg-tab");
  var pImg = document.getElementById("persona-img");
  var pFrame = pImg ? pImg.closest(".persona-phone") : null;
  var pList = document.getElementById("persona-list");
  var pDesc = document.getElementById("persona-kpi-desc");
  var pVal = document.getElementById("persona-kpi-val");

  function renderPersona(key, animate) {
    var table = personasByLang[lang()] || personasByLang["pt-BR"];
    var data = table[key] || table.individual;
    currentPersona = key;

    tabs.forEach(function (t) {
      var active = t.getAttribute("data-persona") === key;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (pFrame) {
      pFrame.classList.toggle("is-desktop", Boolean(data.isDesktop));
    }

    if (pImg) {
      if (animate) {
        pImg.style.opacity = "0.2";
        setTimeout(function () {
          pImg.src = data.img;
          pImg.alt = data.alt;
          pImg.style.opacity = "1";
        }, 140);
      } else {
        pImg.src = data.img;
        pImg.alt = data.alt;
      }
    }

    if (pList) {
      pList.innerHTML = data.items
        .map(function (it) {
          return '<li><span class="p-idx">' + it[0] + "</span><div><strong>" + it[1] + "</strong><p>" + it[2] + "</p></div></li>";
        })
        .join("");
    }

    if (pDesc) pDesc.textContent = data.kpiDesc;
    if (pVal) pVal.textContent = data.kpiVal;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      renderPersona(tab.getAttribute("data-persona"), true);
    });
  });

  // 6. Simulador de projeção e reserva
  var inpSaldo = document.getElementById("sim-saldo");
  var inpPend = document.getElementById("sim-pendencias");
  var inpCompra = document.getElementById("sim-compra");
  var inpEss = document.getElementById("sim-essenciais");
  var inpMeses = document.getElementById("sim-meses");
  var inpRes = document.getElementById("sim-reserva-atual");

  function fmtMoney(n) {
    var isEn = lang() === "en";
    return new Intl.NumberFormat(isEn ? "en-US" : "pt-BR", {
      style: "currency",
      currency: isEn ? "USD" : "BRL"
    }).format(n);
  }

  function calcSim() {
    if (!inpSaldo) return;
    var isEn = lang() === "en";
    var saldo = parseFloat(inpSaldo.value) || 0;
    var pend = parseFloat(inpPend.value) || 0;
    var compra = parseFloat(inpCompra.value) || 0;
    var ess = Math.max(0, parseFloat(inpEss.value) || 0);
    var meses = Math.max(1, Math.min(36, parseInt(inpMeses.value, 10) || 9));
    var reserva = Math.max(0, parseFloat(inpRes.value) || 0);

    var proj = saldo - pend;
    var sim = proj - compra;
    var meta = ess * meses;
    var cobertura = ess > 0 ? reserva / ess : 0;
    var pct = meta > 0 ? Math.min(100, (reserva / meta) * 100) : 0;
    var faltante = Math.max(0, meta - reserva);

    var elProj = document.getElementById("out-projecao");
    var elSim = document.getElementById("out-simulado");
    var elMeta = document.getElementById("out-meta");
    var elCob = document.getElementById("out-cobertura");
    var elPct = document.getElementById("out-pct");
    var elBar = document.getElementById("out-bar");
    var elBarWrap = document.getElementById("out-bar-wrap");
    var elFalt = document.getElementById("out-faltante");

    if (elProj) elProj.textContent = fmtMoney(proj);
    if (elSim) {
      elSim.textContent = fmtMoney(sim);
      elSim.classList.toggle("is-neg", sim < 0);
    }
    if (elMeta) elMeta.textContent = fmtMoney(meta);
    if (elCob) {
      elCob.textContent = isEn
        ? "Current coverage: " + cobertura.toFixed(1) + " months"
        : "Cobertura atual: " + cobertura.toFixed(1).replace(".", ",") + " meses";
    }
    if (elPct) elPct.textContent = isEn ? pct.toFixed(1) + "%" : pct.toFixed(1).replace(".", ",") + "%";
    if (elBar) elBar.style.width = pct.toFixed(1) + "%";
    if (elBarWrap) elBarWrap.setAttribute("aria-valuenow", String(Math.round(pct)));
    if (elFalt) {
      if (isEn) {
        elFalt.textContent = faltante > 0
          ? fmtMoney(faltante) + " remaining to reach your configured reserve target."
          : "Emergency reserve target reached!";
      } else {
        elFalt.textContent = faltante > 0
          ? "Faltam " + fmtMoney(faltante) + " para atingir a meta configurada."
          : "Meta de reserva de emergência atingida!";
      }
    }
  }

  [inpSaldo, inpPend, inpCompra, inpEss, inpMeses, inpRes].forEach(function (el) {
    if (el) el.addEventListener("input", calcSim);
  });

  // 7. Carrossel de telas
  var slidesByLang = {
    "pt-BR": [
      {
        src: "./assets/real-visao-geral-clara.webp",
        title: "Visão geral (modo claro)",
        desc: "Saldo disponível em destaque sólido verde, renda, despesas previsíveis, metas, planejamento e contas cadastradas."
      },
      {
        src: "./assets/real-visao-geral-escura.webp",
        title: "Visão geral (modo escuro)",
        desc: "As mesmas telas com paleta escura ajustada para leitura confortável à noite."
      },
      {
        src: "./assets/real-despesas-escura.webp",
        title: "Despesas por competência",
        desc: "Totais por categoria (Essenciais, Estratégicas, Discricionárias e Imprevisíveis) e tabela de lançamentos com ações diretas."
      },
      {
        src: "./assets/real-investimentos-escura.webp",
        title: "Investimentos e objetivos",
        desc: "Saldo investido consolidado por categoria, reserva de emergência e registro por instituição e liquidez."
      },
      {
        src: "./assets/real-backup-clara.webp",
        title: "Backup rotativo e restauração",
        desc: "Pacote .zip íntegro com banco SQLite, anexos, manifesto SHA-256, backup prévio automático e rotação de 3 dias."
      }
    ],
    "en": [
      {
        src: "./assets/real-visao-geral-clara.webp",
        title: "Overview (light mode)",
        desc: "Available balance highlighted in solid green, alongside income, predictable expenses, goals, planning, and registered accounts."
      },
      {
        src: "./assets/real-visao-geral-escura.webp",
        title: "Overview (dark mode)",
        desc: "The same operational clarity in a dark palette calibrated for comfortable evening use."
      },
      {
        src: "./assets/real-despesas-escura.webp",
        title: "Monthly expenses by period",
        desc: "Category totals (Essential, Strategic, Discretionary, and Unpredictable) and an entry table with direct actions."
      },
      {
        src: "./assets/real-investimentos-escura.webp",
        title: "Investments & goals",
        desc: "Consolidated invested balance by category, emergency reserve progress, and records by institution and liquidity."
      },
      {
        src: "./assets/real-backup-clara.webp",
        title: "Rotating backups & restore",
        desc: "Verified .zip archive containing SQLite database, attachments, SHA-256 manifest, pre-restore snapshot, and 3-day rotation."
      }
    ]
  };

  var idx = 0;
  var carImg = document.getElementById("car-img");
  var carTitle = document.getElementById("car-title");
  var carDesc = document.getElementById("car-desc");
  var carCounter = document.getElementById("car-counter");
  var carFill = document.getElementById("car-progress-fill");
  var prevBtn = document.getElementById("car-prev");
  var nextBtn = document.getElementById("car-next");

  function renderSlide(nextIdx, animate) {
    var slides = slidesByLang[lang()] || slidesByLang["pt-BR"];
    idx = (nextIdx + slides.length) % slides.length;
    var s = slides[idx];
    if (carImg) {
      if (animate) {
        carImg.style.opacity = "0.2";
        setTimeout(function () {
          carImg.src = s.src;
          carImg.alt = s.title + " — ALECE";
          carImg.style.opacity = "1";
        }, 130);
      } else {
        carImg.src = s.src;
        carImg.alt = s.title + " — ALECE";
      }
    }
    if (carTitle) carTitle.textContent = s.title;
    if (carDesc) carDesc.textContent = s.desc;
    if (carCounter) carCounter.textContent = String(idx + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    if (carFill) carFill.style.width = ((idx + 1) / slides.length) * 100 + "%";
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { renderSlide(idx - 1, true); });
  if (nextBtn) nextBtn.addEventListener("click", function () { renderSlide(idx + 1, true); });

  function syncDynamic() {
    renderPersona(currentPersona, false);
    calcSim();
    renderSlide(idx, false);
  }

  window.addEventListener("site:langchange", syncDynamic);
  syncDynamic();
})();
