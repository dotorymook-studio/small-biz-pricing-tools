/* Small Biz Pricing Tools — one-click LAUNCH30 coupon copy (143차, 0-cost CRO).
   Works on the hub coupon bar and on the mini copy button under every calculator CTA.
   The Gumroad links on the site already carry /LAUNCH30; this button copies the code
   only for checkouts that ask for it. No tracking, no storage, no network calls. */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;

  var DEFAULT_LABEL = 'Copy code: LAUNCH30';
  var COPIED_LABEL = 'Copied! 30% off at checkout';
  var FAILED_LABEL = 'Copy failed — code is LAUNCH30';

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function show(btn, text, cls) {
    if (!btn.getAttribute('data-label')) {
      btn.setAttribute('data-label', (btn.textContent || '').trim() || DEFAULT_LABEL);
    }
    btn.textContent = text;
    btn.classList.add(cls);
    btn.classList.remove(cls === 'copied' ? 'copy-failed' : 'copied');
    if (btn.__launchTimer) { clearTimeout(btn.__launchTimer); }
    btn.__launchTimer = setTimeout(function () {
      btn.textContent = btn.getAttribute('data-label') || DEFAULT_LABEL;
      btn.classList.remove('copied');
      btn.classList.remove('copy-failed');
      btn.__launchTimer = null;
    }, 4000);
  }

  function copied(btn) { show(btn, COPIED_LABEL, 'copied'); }
  function failed(btn) { show(btn, FAILED_LABEL, 'copy-failed'); }

  function copyCode(code, btn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(
        function () { copied(btn); },
        function () { if (legacyCopy(code)) { copied(btn); } else { failed(btn); } }
      );
    } else if (legacyCopy(code)) {
      copied(btn);
    } else {
      failed(btn);
    }
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target;
    while (el && el !== document && !(el.getAttribute && el.getAttribute('data-copy-code'))) {
      el = el.parentNode;
    }
    if (!el || el === document || !el.getAttribute) return;
    var code = el.getAttribute('data-copy-code');
    if (!code) return;
    ev.preventDefault();
    copyCode(code, el);
  });
})();
