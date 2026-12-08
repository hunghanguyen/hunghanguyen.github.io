// HMST Studio — shared script: Vietnamese / English switch for bilingual pages.
// Without JS, both languages are shown one after the other.
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var SUPPORTED = ["vi", "en"];
  var KEY = "hmst-lang";

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
  }

  function initial() {
    var hash = (location.hash || "").replace("#", "");
    if (SUPPORTED.indexOf(hash) !== -1) return hash;
    var saved = stored();
    if (SUPPORTED.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("vi") === 0 ? "vi" : "en";
  }

  function apply(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    }
    var title = document.querySelector('meta[name="title-' + lang + '"]');
    if (title) document.title = title.getAttribute("content");
  }

  apply(initial());

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-lang"));
    document.addEventListener("click", function (event) {
      var target = event.target.closest("[data-set-lang]");
      if (!target) return;
      var lang = target.getAttribute("data-set-lang");
      apply(lang);
      remember(lang);
      if (history.replaceState) history.replaceState(null, "", "#" + lang);
    });
  });
})();
