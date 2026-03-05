/* ═══════════════════════════════════════════
   PAGE TRANSITION ENGINE
   Curtain: lime panel + dark panel sweep down/up
═══════════════════════════════════════════ */
(function() {

  // ── Inject curtain HTML ──
  const curtain = document.createElement('div');
  curtain.id = 'page-curtain';
  curtain.innerHTML = '<div class="curtain-panel"></div><div class="curtain-panel"></div>';
  document.body.appendChild(curtain);

  // ── Determine current page for nav highlight ──
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function(a) {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ── Enter animation (page just loaded — curtain sweeps up to reveal) ──
  document.body.classList.add('page-enter');
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      document.body.classList.add('reveal');
      // Clean up after animation
      setTimeout(function() {
        document.body.classList.remove('page-enter', 'reveal');
      }, 800);
    });
  });

  // ── Intercept internal link clicks ──
  document.addEventListener('click', function(e) {
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    // Skip: external, hash-only, mailto, tel, download, new tab
    if (!href) return;
    if (href.startsWith('http') || href.startsWith('//')) return;
    if (href.startsWith('#')) return;
    if (href.startsWith('mailto') || href.startsWith('tel')) return;
    if (link.hasAttribute('download')) return;
    if (link.target === '_blank') return;

    e.preventDefault();
    var destination = href;

    // Trigger exit curtain
    document.body.classList.add('page-exit');

    // Navigate after curtain covers screen
    setTimeout(function() {
      window.location.href = destination;
    }, 600);
  });

  // ── Nav scroll shrink ──
  var nav = document.querySelector('.nav');
  if (nav) {
    window.addEventListener('scroll', function() {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // ── Mobile menu ──
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  // ── Scroll reveal ──
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(function(el) {
    observer.observe(el);
  });

  // ── Accordion (experience items) ──
  window.toggleExp = function(header) {
    var item = header.parentElement;
    var wasOpen = item.classList.contains('open');
    document.querySelectorAll('.exp-item').forEach(function(i) { i.classList.remove('open'); });
    if (!wasOpen) item.classList.add('open');
  };

  // ── Contact form ──
  window.submitForm = function(e) {
    e.preventDefault();
    var btn = e.target.querySelector('.form-submit');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(function() {
      var success = document.getElementById('form-success');
      if (success) success.style.display = 'block';
      e.target.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }, 1200);
  };

})();
