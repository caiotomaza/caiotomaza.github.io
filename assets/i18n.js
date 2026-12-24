/* Motor compartilhado de internacionalização (PT-BR / EN)
 * Detecta o idioma do navegador automaticamente, persiste a escolha manual em
 * localStorage ("ct_site_lang") entre Portfólio, ALECE, Cianita e Docs.
 */
(function (global) {
  "use strict";

  var STORAGE_KEY = "ct_site_lang";
  var SUPPORTED = ["pt-BR", "en"];

  function normalizeLang(raw) {
    if (!raw) return null;
    var v = String(raw).trim().toLowerCase();
    if (v.indexOf("pt") === 0) return "pt-BR";
    if (v.indexOf("en") === 0) return "en";
    return null;
  }

  function detectInitialLang() {
    try {
      var saved = normalizeLang(global.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (e) {}

    var navLangs = [];
    if (navigator.languages && navigator.languages.length) {
      navLangs = Array.prototype.slice.call(navigator.languages);
    } else if (navigator.language || navigator.userLanguage) {
      navLangs = [navigator.language || navigator.userLanguage];
    }

    for (var i = 0; i < navLangs.length; i++) {
      var match = normalizeLang(navLangs[i]);
      if (match) return match;
    }
    return "en";
  }

  function createI18n(dict) {
    var currentLang = detectInitialLang();

    function t(key, fallback) {
      var table = (dict && dict[currentLang]) || (dict && dict["pt-BR"]) || {};
      if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
      var pt = (dict && dict["pt-BR"]) || {};
      if (Object.prototype.hasOwnProperty.call(pt, key)) return pt[key];
      return fallback !== undefined ? fallback : key;
    }

    function apply(lang) {
      var next = normalizeLang(lang) || "pt-BR";
      if (SUPPORTED.indexOf(next) === -1) next = "en";
      currentLang = next;

      document.documentElement.setAttribute("lang", next);
      document.documentElement.setAttribute("data-lang", next);

      var titleVal = t("meta.title", "");
      if (titleVal) document.title = titleVal;

      var descVal = t("meta.description", "");
      if (descVal) {
        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute("content", descVal);
      }

      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle && titleVal) ogTitle.setAttribute("content", titleVal);

      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && descVal) ogDesc.setAttribute("content", descVal);

      var ogLoc = document.querySelector('meta[property="og:locale"]');
      if (ogLoc) ogLoc.setAttribute("content", next === "pt-BR" ? "pt_BR" : "en_US");

      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var k = el.getAttribute("data-i18n");
        var v = t(k, null);
        if (v !== null) el.textContent = v;
      });

      document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
        var k = el.getAttribute("data-i18n-html");
        var v = t(k, null);
        if (v !== null) el.innerHTML = v;
      });

      document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
        var spec = el.getAttribute("data-i18n-attr");
        if (!spec) return;
        spec.split(",").forEach(function (pair) {
          var parts = pair.split(":");
          if (parts.length < 2) return;
          var attr = parts[0].trim();
          var k = parts.slice(1).join(":").trim();
          var v = t(k, null);
          if (attr && v !== null) el.setAttribute(attr, v);
        });
      });

      document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
        var codeEl = btn.querySelector("[data-lang-code]");
        if (codeEl) codeEl.textContent = next === "pt-BR" ? "PT" : "EN";
        var aria = next === "pt-BR"
          ? "Mudar idioma para Inglês (EN)"
          : "Switch language to Brazilian Portuguese (PT-BR)";
        btn.setAttribute("aria-label", aria);
        btn.setAttribute("title", aria);
      });

      try {
        global.dispatchEvent(new CustomEvent("site:langchange", { detail: { lang: next } }));
      } catch (e) {}
    }

    function setLang(lang) {
      var next = normalizeLang(lang) || "pt-BR";
      try {
        global.localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      apply(next);
    }

    function toggle() {
      setLang(currentLang === "pt-BR" ? "en" : "pt-BR");
    }

    function bind() {
      document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
        if (btn.__i18nBound) return;
        btn.__i18nBound = true;
        btn.addEventListener("click", toggle);
      });
      apply(currentLang);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bind);
    } else {
      bind();
    }

    return {
      getLang: function () { return currentLang; },
      setLang: setLang,
      toggle: toggle,
      t: t,
      apply: apply
    };
  }

  global.SiteI18n = {
    STORAGE_KEY: STORAGE_KEY,
    detectInitialLang: detectInitialLang,
    create: createI18n
  };
})(window);
