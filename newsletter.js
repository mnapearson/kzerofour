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
