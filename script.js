(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var themeLabel = document.querySelector("[data-theme-label]");
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("[data-nav]");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-item"));
  var masthead = document.getElementById("topo");
  var progressBar = document.getElementById("scroll-progress");

  function currentLang() {
    return (window.portfolioI18n && window.portfolioI18n.getLang()) || document.documentElement.getAttribute("data-lang") || "pt-BR";
  }

  function t(key, fallback) {
    return window.portfolioI18n ? window.portfolioI18n.t(key, fallback) : fallback;
  }

  function syncThemeUI(theme) {
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? t("ui.theme_light", "Claro") : t("ui.theme_dark", "Escuro");
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#111110" : "#F5F3EE");
    }
  }

  syncThemeUI(root.getAttribute("data-theme") || "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("ct_portfolio_theme", next);
      } catch (e) {}
      syncThemeUI(next);
    });
  }

  function closeMenu() {
    if (!nav || !menuBtn) return;
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", t("ui.menu_open", "Abrir menu"));
    document.body.classList.remove("menu-open");
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? t("ui.menu_close", "Fechar menu") : t("ui.menu_open", "Abrir menu"));
      document.body.classList.toggle("menu-open", open);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  // Scroll progress bar + masthead shadow
  function onScroll() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (masthead) {
      masthead.classList.toggle("is-scrolled", scrollTop > 12);
    }
    if (progressBar) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = pct + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active nav highlight on scroll
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var targetHref = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === targetHref);
          });
        });
      },
      { rootMargin: "-28% 0px -60% 0px" }
    );
    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  // Scroll reveal animations
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Animated metric counters (locale-aware)
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatCounterValue(val, format, el) {
    var lang = currentLang();
    var locale = lang === "en" ? "en-US" : "pt-BR";
    var suffix = lang === "en"
      ? (el.getAttribute("data-suffix-en") !== null ? el.getAttribute("data-suffix-en") : (el.getAttribute("data-suffix") || ""))
      : (el.getAttribute("data-suffix") || "");
    if (format === "int") {
      return Math.round(val).toLocaleString(locale) + suffix;
    }
    if (format === "pct") {
      return val.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%";
    }
    return Math.round(val) + suffix;
  }

  function renderCountersStatic() {
    counters.forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var format = el.getAttribute("data-format");
      if (!isNaN(target)) {
        el.textContent = formatCounterValue(target, format, el);
      }
    });
  }

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var format = el.getAttribute("data-format");
    if (isNaN(target) || reducedMotion) {
      if (!isNaN(target)) el.textContent = formatCounterValue(target, format, el);
      return;
    }

    var duration = 900;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatCounterValue(target * eased, format, el);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }
    window.requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && counters.length && !reducedMotion) {
    var countObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (c) {
      countObserver.observe(c);
    });
  } else {
    renderCountersStatic();
  }

  window.addEventListener("site:langchange", function () {
    syncThemeUI(root.getAttribute("data-theme") || "light");
    renderCountersStatic();
  });

  // Copy buttons in Contact with visual feedback
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        var label = btn.querySelector("span");
        var key = label ? label.getAttribute("data-i18n") : null;
        var original = label ? label.textContent : btn.textContent;
        btn.classList.add("is-copied");
        if (label) label.textContent = t("ui.copied", "Copiado!");
        window.setTimeout(function () {
          btn.classList.remove("is-copied");
          if (label) label.textContent = key ? t(key, original) : original;
        }, 1800);
      });
    });
  });
})();
