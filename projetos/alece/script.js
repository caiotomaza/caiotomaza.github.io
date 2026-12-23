/* ALECE — Interações da página de apresentação */
(function () {
  "use strict";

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
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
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
  var personas = {
    individual: {
      img: "./assets/painel-390.png",
      alt: "Prévia do ALECE para uso individual",
      isDesktop: false,
      kpiDesc: "Meta inicial sugerida para autonomia financeira, editável por perfil a qualquer momento.",
      kpiVal: "9 meses",
      items: [
        ["01", "Clareza mensal em segundos", "Abra o painel e veja imediatamente o saldo disponível, as pendências da competência e o valor livre projetado."],
        ["02", "Simulação sem sujar o histórico", "Teste compras parceladas ou imprevistos no simulador antes de assumir o compromisso no mundo real."],
        ["03", "Privacidade absoluta no desktop", "Sem conta em nuvem, sem login forçado e sem enviar extratos bancários para servidores de terceiros."]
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
  };

  var tabs = document.querySelectorAll(".seg-tab");
  var pImg = document.getElementById("persona-img");
  var pFrame = pImg ? pImg.closest(".persona-phone") : null;
  var pList = document.getElementById("persona-list");
  var pDesc = document.getElementById("persona-kpi-desc");
  var pVal = document.getElementById("persona-kpi-val");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var key = tab.getAttribute("data-persona");
      var data = personas[key];
      if (!data) return;

      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (pFrame) {
        pFrame.classList.toggle("is-desktop", Boolean(data.isDesktop));
      }

      if (pImg) {
        pImg.style.opacity = "0.2";
        setTimeout(function () {
          pImg.src = data.img;
          pImg.alt = data.alt;
          pImg.style.opacity = "1";
        }, 140);
      }

      if (pList) {
        pList.innerHTML = data.items
          .map(function (it) {
            return (
              '<li><span class="p-idx">' +
              it[0] +
              "</span><div><strong>" +
              it[1] +
              "</strong><p>" +
              it[2] +
              "</p></div></li>"
            );
          })
          .join("");
      }

      if (pDesc) pDesc.textContent = data.kpiDesc;
      if (pVal) pVal.textContent = data.kpiVal;
    });
  });

  // 6. Simulador de projeção e reserva
  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  var inpSaldo = document.getElementById("sim-saldo");
  var inpPend = document.getElementById("sim-pendencias");
  var inpCompra = document.getElementById("sim-compra");
  var inpEss = document.getElementById("sim-essenciais");
  var inpMeses = document.getElementById("sim-meses");
  var inpRes = document.getElementById("sim-reserva-atual");

  function calcSim() {
    if (!inpSaldo) return;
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

    if (elProj) elProj.textContent = brl.format(proj);
    if (elSim) {
      elSim.textContent = brl.format(sim);
      elSim.classList.toggle("is-neg", sim < 0);
    }
    if (elMeta) elMeta.textContent = brl.format(meta);
    if (elCob) elCob.textContent = "Cobertura atual: " + cobertura.toFixed(1).replace(".", ",") + " meses";
    if (elPct) elPct.textContent = pct.toFixed(1).replace(".", ",") + "%";
    if (elBar) elBar.style.width = pct.toFixed(1) + "%";
    if (elBarWrap) elBarWrap.setAttribute("aria-valuenow", String(Math.round(pct)));
    if (elFalt) {
      elFalt.textContent =
        faltante > 0
          ? "Faltam " + brl.format(faltante) + " para atingir a meta configurada."
          : "Meta de reserva de emergência atingida!";
    }
  }

  [inpSaldo, inpPend, inpCompra, inpEss, inpMeses, inpRes].forEach(function (el) {
    if (el) el.addEventListener("input", calcSim);
  });
  calcSim();

  // 7. Carrossel de telas
  var slides = [
    {
      src: "./assets/real-visao-geral-clara.webp",
      title: "Visão geral (modo claro)",
      desc: "Saldo disponível em destaque sólido verde, renda, despesas previsíveis, metas, planejamento e contas cadastradas."
    },
    {
      src: "./assets/real-visao-geral-escura.webp",
      title: "Visão geral (modo escuro)",
      desc: "Mesma clareza operacional com paleta escura calibrada para uso confortável à noite."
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
  ];

  var idx = 0;
  var carImg = document.getElementById("car-img");
  var carTitle = document.getElementById("car-title");
  var carDesc = document.getElementById("car-desc");
  var carCounter = document.getElementById("car-counter");
  var carFill = document.getElementById("car-progress-fill");
  var prevBtn = document.getElementById("car-prev");
  var nextBtn = document.getElementById("car-next");

  function renderSlide(nextIdx) {
    idx = (nextIdx + slides.length) % slides.length;
    var s = slides[idx];
    if (carImg) {
      carImg.style.opacity = "0.2";
      setTimeout(function () {
        carImg.src = s.src;
        carImg.alt = s.title + " — interface real do ALECE";
        carImg.style.opacity = "1";
      }, 130);
    }
    if (carTitle) carTitle.textContent = s.title;
    if (carDesc) carDesc.textContent = s.desc;
    if (carCounter) carCounter.textContent = String(idx + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    if (carFill) carFill.style.width = ((idx + 1) / slides.length) * 100 + "%";
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { renderSlide(idx - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { renderSlide(idx + 1); });
})();
