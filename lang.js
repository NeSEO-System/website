/* NeSEO language toggle: German / English.
   Text for each language sits in elements with class "de" or "en".
   The choice is remembered in the browser (localStorage, no cookie).
   Links with data-href-de / data-href-en point to the matching homepage (/ or /en/). */
(function () {
  var KEY = 'neseo-lang';
  var root = document.documentElement;

  function initial() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'de' || q === 'en') { localStorage.setItem(KEY, q); return q; }
      var saved = localStorage.getItem(KEY);
      if (saved === 'de' || saved === 'en') return saved;
    } catch (e) {}
    var nav = (navigator.language || 'de').toLowerCase();
    return nav.indexOf('de') === 0 ? 'de' : 'en';
  }

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    var d = root.getAttribute('data-desc-' + lang);
    var meta = document.querySelector('meta[name="description"]');
    if (d && meta) meta.setAttribute('content', d);
    var els = document.querySelectorAll('[data-ph-' + lang + ']');
    for (var i = 0; i < els.length; i++) els[i].setAttribute('placeholder', els[i].getAttribute('data-ph-' + lang));
    var btns = document.querySelectorAll('.lang-toggle button');
    for (var j = 0; j < btns.length; j++) btns[j].setAttribute('aria-pressed', btns[j].getAttribute('data-set-lang') === lang ? 'true' : 'false');
    var links = document.querySelectorAll('[data-href-' + lang + ']');
    for (var k = 0; k < links.length; k++) links[k].setAttribute('href', links[k].getAttribute('data-href-' + lang));
    var hidden = document.getElementById('form-lang');
    if (hidden) hidden.value = lang === 'de' ? 'Deutsch' : 'English';
  }

  var lang = initial();
  root.setAttribute('data-lang', lang); // set early to avoid a flash of both languages

  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-set-lang]');
      if (!b) return;
      lang = b.getAttribute('data-set-lang');
      try { localStorage.setItem(KEY, lang); } catch (err) {}
      apply(lang);
    });
  });
})();
