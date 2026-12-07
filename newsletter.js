(function () {
  var form = document.querySelector('form.nl');
  if (!form) return;
  var msg = form.querySelector('.nl-msg');
  var btn = form.querySelector('button');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = form.elements.email.value.trim();
    var company = form.elements.company.value;
    if (!email) { msg.textContent = 'Something went wrong, please try again.'; return; }
    btn.disabled = true;
    msg.textContent = '';
    fetch('/.netlify/functions/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, company: company })
    }).then(function (r) {
      if (!r.ok) throw new Error('bad');
      msg.textContent = 'Thanks, check your inbox to confirm.';
      form.elements.email.value = '';
    }).catch(function () {
      msg.textContent = 'Something went wrong, please try again.';
    }).then(function () { btn.disabled = false; });
  });
})();

(function () {
  var modal = document.getElementById('welcome');
  if (!modal) return;
  var params = new URLSearchParams(window.location.search);
  if (params.get('subscribed') !== '1') return;
  var page = document.querySelector('.page');
  var closeBtn = modal.querySelector('.modal-x');
  var focusables = modal.querySelectorAll('button');
  var previous = document.activeElement;
  function close() {
    modal.hidden = true;
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    var back = previous && previous !== document.body && document.contains(previous) ? previous : page;
    if (back) back.focus();
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  modal.querySelectorAll('[data-close]').forEach(function (el) { el.addEventListener('click', close); });
  modal.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  document.addEventListener('keydown', onKey);
  closeBtn.focus();
  params.delete('subscribed');
  var q = params.toString();
  history.replaceState(null, '', window.location.pathname + (q ? '?' + q : '') + window.location.hash);
})();
