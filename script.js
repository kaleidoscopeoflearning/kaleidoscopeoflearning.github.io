// Kaleidoscope Of Learning — shared site behaviors
(function () {
  // big "all pages" drawer menu (navy slide-in, like kaleidoscopeoflearning.com)
  var bigBtn = document.getElementById('bigMenuBtn');
  var bigMenu = document.getElementById('bigMenu');
  var bigClose = document.getElementById('bigMenuClose');
  function setBig(open) {
    if (!bigMenu) return;
    bigMenu.classList.toggle('open', open);
    bigMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (bigBtn) bigBtn.addEventListener('click', function () { setBig(true); });
  if (bigClose) bigClose.addEventListener('click', function () { setBig(false); });
  if (bigMenu) {
    bigMenu.addEventListener('click', function (e) {
      if (e.target === bigMenu || e.target.closest('a')) setBig(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setBig(false);
    });
  }

  // mobile hamburger opens the same drawer
  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      menuBtn.setAttribute('aria-expanded', 'true');
      setBig(true);
    });
  }

  // drawer "+" groups open/close
  document.querySelectorAll('.dr-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.closest('.dr-group');
      var open = group.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  // highlight the current page and open its group
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#bigMenu a[href]').forEach(function (a) {
    if (a.getAttribute('href') === here) {
      a.classList.add('active');
      var g = a.closest('.dr-group');
      if (g) {
        g.classList.add('open');
        var t = g.querySelector('.dr-toggle');
        if (t) t.setAttribute('aria-expanded', 'true');
      }
    }
  });

  // weather bar dismiss (remembered for the session)
  var wb = document.getElementById('weatherBar');
  var wbClose = document.getElementById('wbClose');
  try {
    if (wb && sessionStorage.getItem('wb-dismissed') === '1') wb.classList.add('hidden');
  } catch (e) {}
  if (wbClose && wb) {
    wbClose.addEventListener('click', function () {
      wb.classList.add('hidden');
      try { sessionStorage.setItem('wb-dismissed', '1'); } catch (e) {}
    });
  }

  // demo forms: pretend submit with a happy success card
  document.querySelectorAll('form.demo-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.dataset.inboxType) {
        var allowed = {
          'child-enrollment': ['start', 'room', 'ftpt', 'care'],
          'job-application': ['jrole', 'jexp'],
          'teacher-enrollment': ['tsubj', 'tages', 'thours', 'texp', 'tdevice', 'tcam']
        }[form.dataset.inboxType] || [];
        var fields = [];
        form.querySelectorAll('input:not([type="checkbox"]), select, textarea').forEach(function (control) {
          if (!control.value || allowed.indexOf(control.id) === -1) return;
          var label = control.id ? form.querySelector('label[for="' + control.id + '"]') : null;
          fields.push({ label: label ? label.textContent.trim() : (control.name || control.id || 'Answer'), value: control.value });
        });
        form.querySelectorAll('.day-checks').forEach(function (group) {
          var field = group.closest('.field');
          var title = field && field.querySelector(':scope > label');
          if (!title || form.dataset.inboxType === 'child-enrollment') return;
          var chosen = Array.from(group.querySelectorAll('input[type="checkbox"]:checked')).map(function (box) {
            return box.closest('label').textContent.trim();
          });
          if (chosen.length) fields.push({ label: title.textContent.trim(), value: chosen.join(', ') });
        });
        try {
          var key = 'kaleidoscopePretendInboxV1';
          var entries = JSON.parse(localStorage.getItem(key) || '[]');
          entries.push({ id: String(Date.now()) + Math.random().toString(16).slice(2), type: form.dataset.inboxType, createdAt: new Date().toISOString(), fields: fields });
          localStorage.setItem(key, JSON.stringify(entries));
        } catch (err) {
          var notice = document.createElement('p');
          notice.className = 'form-note';
          notice.setAttribute('role', 'alert');
          notice.textContent = 'This browser could not save the pretend entry. Nothing was sent anywhere.';
          form.insertBefore(notice, form.querySelector('button[type="submit"]'));
          return;
        }
      }
      form.style.display = 'none';
      var ok = document.getElementById(form.dataset.success || 'formSuccess');
      if (ok) {
        ok.classList.add('show');
        ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // demo logins: any friendly credentials open the pretend dashboard
  document.querySelectorAll('form.demo-login').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var login = form.closest('.login-stage');
      if (login) login.style.display = 'none';
      var dash = document.getElementById(form.dataset.dash || 'portalDash');
      if (dash) {
        dash.classList.add('show');
        dash.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // notification bell
  var bellBtn = document.getElementById('bellBtn');
  var bellPanel = document.getElementById('bellPanel');
  if (bellBtn && bellPanel) {
    bellBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      bellPanel.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!bellPanel.contains(e.target) && e.target !== bellBtn) bellPanel.classList.remove('open');
    });
  }

  // demo payment modal
  var payOpen = document.querySelectorAll('[data-pay-open]');
  var payModal = document.getElementById('payModal');
  var payClose = document.getElementById('payClose');
  payOpen.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      if (payModal) payModal.classList.add('open');
    });
  });
  if (payClose && payModal) {
    payClose.addEventListener('click', function () { payModal.classList.remove('open'); });
    payModal.addEventListener('click', function (e) {
      if (e.target === payModal) payModal.classList.remove('open');
    });
  }

  // scroll reveal
  var targets = document.querySelectorAll('.section-head, .info-card, .about-text, .about-card, .program-card, .timeline li, .why-card, .enroll-card, .gal-tile, .tour-stop, .feed li, .stat-card');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('visible'); });
  }
})();
