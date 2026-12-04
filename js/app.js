(function () {
  var STORAGE_KEY = "mob_ideal_a11y_v1";
  var defaults = {
    fontSize: 16,
    dark: false,
    highContrast: false,
    spacing: false,
    highlightLinks: false,
    reduceMotion: false,
    vlibras: false,
  };

  var state = Object.assign({}, defaults);
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) state = Object.assign({}, defaults, JSON.parse(saved));
  } catch (e) {}

  function anunciar(msg) {
    var sr = document.getElementById("anuncio");
    var vis = document.getElementById("statusVisual");
    if (sr) sr.textContent = msg;
    if (vis && msg) {
      vis.textContent = msg;
      vis.classList.add("show");
    }
  }

  function loadVlibras(enabled) {
    var wrapper = document.getElementById("vlibras-widget-container");
    if (!enabled) {
      if (wrapper) wrapper.style.display = "none";
      return;
    }
    if (wrapper) {
      wrapper.style.display = "block";
      return;
    }

    wrapper = document.createElement("div");
    wrapper.id = "vlibras-widget-container";
    wrapper.setAttribute("vw", "");
    wrapper.className = "enabled";
    wrapper.innerHTML =
      '<div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div>';
    document.body.appendChild(wrapper);

    var script = document.createElement("script");
    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.async = true;
    script.onload = function () {
      try {
        if (window.VLibras && window.VLibras.Widget) {
          new window.VLibras.Widget("https://vlibras.gov.br/app");
          anunciar("Intérprete oficial VLibras ativado.");
        }
      } catch (e) {}
    };
    script.onerror = function () {
      anunciar(
        "O plugin externo VLibras está indisponível neste ambiente; utilize Audiodescrição e Transcrição do Vídeo logo abaixo."
      );
    };
    document.body.appendChild(script);
  }

  function applyState() {
    var root = document.documentElement;
    root.style.fontSize = state.fontSize + "px";
    root.classList.toggle("a11y-spacing", state.spacing);
    root.classList.toggle("a11y-highlight-links", state.highlightLinks);
    root.classList.toggle("a11y-reduce-motion", state.reduceMotion);

    document.body.classList.toggle("dark", state.dark && !state.highContrast);
    document.body.classList.toggle("high-contrast", state.highContrast);

    document.getElementById("btnDark")?.setAttribute("aria-pressed", String(state.dark));
    document
      .getElementById("btnContrast")
      ?.setAttribute("aria-pressed", String(state.highContrast));
    document.getElementById("btnSpacing")?.setAttribute("aria-pressed", String(state.spacing));
    document
      .getElementById("btnLinks")
      ?.setAttribute("aria-pressed", String(state.highlightLinks));
    document
      .getElementById("btnMotion")
      ?.setAttribute("aria-pressed", String(state.reduceMotion));
    document.getElementById("btnLibras")?.setAttribute("aria-pressed", String(state.vlibras));

    var isModified =
      state.fontSize !== 16 ||
      state.dark ||
      state.highContrast ||
      state.spacing ||
      state.highlightLinks ||
      state.reduceMotion ||
      state.vlibras;

    document.getElementById("btnResetA11y")?.classList.toggle("hidden", !isModified);

    loadVlibras(state.vlibras);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function toggleApoio(id, btn) {
    var box = document.getElementById(id);
    if (!box) return;
    var aberto = box.classList.toggle("show");
    btn.setAttribute("aria-expanded", String(aberto));
  }

  function salvarLgpd(escolha) {
    try {
      localStorage.setItem("mob_ideal_lgpd", escolha);
    } catch (e) {}
    document.getElementById("cookieIdeal")?.classList.add("hidden");
    anunciar("Preferência de privacidade salva.");
  }

  function aplicarDadosJson(data) {
    if (!data) return;

    if (data.site) {
      var brand = document.getElementById("siteBrand");
      var title = document.getElementById("siteTitle");
      var sub = document.getElementById("siteSub");
      var copy = document.getElementById("footerCopy");
      if (brand && data.site.brand) brand.textContent = data.site.brand;
      if (title && data.site.title) title.textContent = data.site.title;
      if (sub && data.site.subtitle) sub.textContent = data.site.subtitle;
      if (copy && data.site.copyright) copy.textContent = data.site.copyright;
    }

    if (Array.isArray(data.navigation)) {
      var navList = document.getElementById("navList");
      if (navList) {
        navList.innerHTML = "";
        data.navigation.forEach(function (item) {
          var li = document.createElement("li");
          var a = document.createElement("a");
          a.href = item.href;
          a.textContent = item.label;
          li.appendChild(a);
          navList.appendChild(li);
        });
      }
    }

    if (data.infographic) {
      var infoImg = document.getElementById("infograficoImg");
      if (infoImg && data.infographic.altText) {
        infoImg.alt = data.infographic.altText;
      }
    }

    if (data.video) {
      var vidTitle = document.getElementById("t-vid");
      var vidFrame = document.getElementById("videoFrame");
      var audioTxt = document.getElementById("audioTexto");
      var transTxt = document.getElementById("transTexto");
      if (vidTitle && data.video.sectionTitle) vidTitle.textContent = data.video.sectionTitle;
      if (vidFrame && data.video.embedUrl) vidFrame.src = data.video.embedUrl;
      if (vidFrame && data.video.iframeTitle) vidFrame.title = data.video.iframeTitle;
      if (audioTxt && data.video.audiodescricao) audioTxt.textContent = data.video.audiodescricao;
      if (transTxt && data.video.transcricao) transTxt.textContent = '"' + data.video.transcricao + '"';
    }

    if (data.survey) {
      var formTitle = document.getElementById("t-pesquisa");
      var formsFrame = document.getElementById("formsFrame");
      var formsExt = document.getElementById("formsExtLink");
      if (formTitle && data.survey.sectionTitle) formTitle.textContent = data.survey.sectionTitle;
      if (formsFrame && data.survey.embedUrl) formsFrame.src = data.survey.embedUrl;
      if (formsFrame && data.survey.iframeTitle) formsFrame.title = data.survey.iframeTitle;
      if (formsExt && data.survey.directUrl) formsExt.href = data.survey.directUrl;
    }

    if (data.pdfGuide) {
      var pdfLink = document.getElementById("pdfGuideLink");
      var pdfLabel = document.getElementById("pdfGuideLabel");
      if (pdfLink && data.pdfGuide.url) pdfLink.href = data.pdfGuide.url;
      if (pdfLabel && data.pdfGuide.label) pdfLabel.textContent = data.pdfGuide.label;
    }

    if (data.lgpd) {
      var cTit = document.getElementById("cTitText");
      var cDesc = document.getElementById("cDesc");
      var btnRej = document.getElementById("btnCookieRej");
      var btnAce = document.getElementById("btnCookieAce");
      if (cTit && data.lgpd.title) cTit.textContent = data.lgpd.title;
      if (cDesc && data.lgpd.description) cDesc.textContent = data.lgpd.description;
      if (btnRej && data.lgpd.rejectLabel) btnRej.textContent = data.lgpd.rejectLabel;
      if (btnAce && data.lgpd.acceptLabel) btnAce.textContent = data.lgpd.acceptLabel;
    }
  }

  function init() {
    document.getElementById("btnFontDown")?.addEventListener("click", function () {
      state.fontSize = Math.max(12, state.fontSize - 2);
      applyState();
      anunciar("Fonte ajustada para " + state.fontSize + " pixels.");
    });

    document.getElementById("btnFontReset")?.addEventListener("click", function () {
      state.fontSize = 16;
      applyState();
      anunciar("Fonte padrão restaurada.");
    });

    document.getElementById("btnFontUp")?.addEventListener("click", function () {
      state.fontSize = Math.min(24, state.fontSize + 2);
      applyState();
      anunciar("Fonte ajustada para " + state.fontSize + " pixels.");
    });

    document.getElementById("btnDark")?.addEventListener("click", function () {
      state.dark = !state.dark;
      if (state.dark) state.highContrast = false;
      applyState();
      anunciar(state.dark ? "Modo escuro ativado." : "Modo escuro desativado.");
    });

    document.getElementById("btnContrast")?.addEventListener("click", function () {
      state.highContrast = !state.highContrast;
      if (state.highContrast) state.dark = false;
      applyState();
      anunciar(state.highContrast ? "Alto contraste ativado." : "Alto contraste desativado.");
    });

    document.getElementById("btnSpacing")?.addEventListener("click", function () {
      state.spacing = !state.spacing;
      applyState();
      anunciar(
        state.spacing
          ? "Espaçamento ampliado de leitura ativado."
          : "Espaçamento padrão restaurado."
      );
    });

    document.getElementById("btnLinks")?.addEventListener("click", function () {
      state.highlightLinks = !state.highlightLinks;
      applyState();
      anunciar(
        state.highlightLinks ? "Destaque de links ativado." : "Destaque de links desativado."
      );
    });

    document.getElementById("btnMotion")?.addEventListener("click", function () {
      state.reduceMotion = !state.reduceMotion;
      applyState();
      anunciar(
        state.reduceMotion ? "Animações reduzidas ativadas." : "Animações padrão restauradas."
      );
    });

    document.getElementById("btnLibras")?.addEventListener("click", function () {
      state.vlibras = !state.vlibras;
      applyState();
      if (!state.vlibras) anunciar("Intérprete VLibras ocultado.");
    });

    document.getElementById("btnResetA11y")?.addEventListener("click", function () {
      state = Object.assign({}, defaults);
      applyState();
      anunciar("Preferências de acessibilidade restauradas ao padrão.");
    });

    document.getElementById("btnAudio")?.addEventListener("click", function () {
      toggleApoio("boxAudio", this);
    });
    document.getElementById("btnTrans")?.addEventListener("click", function () {
      toggleApoio("boxTrans", this);
    });

    document.getElementById("openPrivacyPolicy")?.addEventListener("click", function () {
      document.getElementById("privacyModal")?.classList.remove("hidden");
      document.getElementById("closePrivacyPolicy")?.focus();
    });
    document.getElementById("closePrivacyPolicy")?.addEventListener("click", function () {
      document.getElementById("privacyModal")?.classList.add("hidden");
    });

    document.getElementById("openCookiePrefs")?.addEventListener("click", function () {
      document.getElementById("cookieIdeal")?.classList.remove("hidden");
    });
    document.getElementById("btnCookieRej")?.addEventListener("click", function () {
      salvarLgpd("rejected");
    });
    document.getElementById("btnCookieAce")?.addEventListener("click", function () {
      salvarLgpd("accepted");
    });

    window.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        document.getElementById("privacyModal")?.classList.add("hidden");
      }
    });

    try {
      if (!localStorage.getItem("mob_ideal_lgpd")) {
        document.getElementById("cookieIdeal")?.classList.remove("hidden");
      }
    } catch (e) {}

    applyState();

    fetch("./data/data.json")
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(aplicarDadosJson)
      .catch(function () {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
