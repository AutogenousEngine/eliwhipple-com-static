(function () {
  document.querySelectorAll('form.static-form').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var btn = form.querySelector('input[type=submit]');
      var note = form.querySelector('.static-form-note');
      if (!note) {
        note = document.createElement('p');
        note.className = 'static-form-note';
        note.setAttribute('role', 'status');
        form.appendChild(note);
      }
      var label = btn.value;
      btn.disabled = true;
      btn.value = 'Sending...';
      fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.success) {
            form.reset();
            note.textContent = 'Thank you. Your message was sent and I will reply by email.';
          } else {
            note.textContent = 'That did not send: ' + (j.message || 'please try again') + '. You can email eli@healingspiral.io instead.';
          }
        })
        .catch(function () {
          note.textContent = 'That did not send. Please try again, or email eli@healingspiral.io.';
        })
        .then(function () { btn.disabled = false; btn.value = label; });
    });
  });
})();
