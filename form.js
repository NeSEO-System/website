/* Submits the lead form to Web3Forms via fetch (JSON).
   Without JavaScript the form POSTs to the same endpoint. */
(function () {
  var form = document.getElementById('lead-form');
  if (!form || typeof fetch !== 'function') return;

  var de = (document.documentElement.getAttribute('lang') || 'de').indexOf('de') === 0;
  var L = de
    ? { sending: 'Wird gesendet…' }
    : { sending: 'Sending…' };

  var success = document.getElementById('form-success');
  var errorBox = document.getElementById('form-error');
  var fields = form.querySelector('.form-fields');
  var btn = form.querySelector('button[type="submit"]');
  var btnLabel = btn ? btn.textContent : '';

  function show(el, on) {
    if (!el) return;
    el.hidden = !on;
  }

  function fail() {
    form.removeAttribute('data-sending');
    if (btn) {
      btn.disabled = false;
      btn.textContent = btnLabel;
    }
    show(success, false);
    show(errorBox, true);
    if (errorBox) errorBox.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.getAttribute('data-sending')) return;

    show(success, false);
    show(errorBox, false);

    var data = {};
    new FormData(form).forEach(function (value, key) {
      data[key] = value;
    });
    // The redirect field is only for visitors without JavaScript (plain form POST).
    delete data.redirect;

    form.setAttribute('data-sending', '1');
    if (btn) {
      btn.disabled = true;
      btn.textContent = L.sending;
    }

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(data)
    })
      .then(function (res) {
        return res.json().then(function (json) {
          return { ok: res.ok && json && json.success };
        }, function () {
          return { ok: false };
        });
      })
      .then(function (result) {
        if (!result.ok) { fail(); return; }
        form.reset();
        form.removeAttribute('data-sending');
        if (fields) fields.hidden = true;
        show(errorBox, false);
        show(success, true);
        if (success) success.focus();
      })
      .catch(function () { fail(); });
  });
})();
