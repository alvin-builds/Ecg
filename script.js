/* ==========================================================================
   EBENEZER CHURCH OF GLORY — INTERACTIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- 1. Mobile Menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. Navbar Shadow + Back-to-Top ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 40);
    backToTop?.classList.toggle('visible', window.scrollY > 420);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 3. Scroll Fade-in ---------- */
  const faders = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    faders.forEach(f => observer.observe(f));
  } else {
    faders.forEach(f => f.classList.add('appear'));
  }

  /* ---------- 4. Contact Form Validation ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9+\-\s()]{7,}$/;

    const showError = (id, message) => {
      const field = document.getElementById(id);
      const err = contactForm.querySelector(`[data-error-for="${id}"]`);
      field?.classList.add('error');
      if (err) { err.textContent = message; err.classList.add('visible'); }
    };

    const clearErrors = () => {
      contactForm.querySelectorAll('.form-control').forEach(f => f.classList.remove('error'));
      contactForm.querySelectorAll('.error-msg').forEach(e => {
        e.textContent = '';
        e.classList.remove('visible');
      });
      const fb = document.getElementById('contactFeedback');
      if (fb) { fb.className = 'form-feedback'; fb.textContent = ''; }
    };

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      clearErrors();

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      let valid = true;

      if (fullName.length < 2) { showError('fullName', 'Please enter your full name.'); valid = false; }
      if (!emailPattern.test(email)) { showError('email', 'Please enter a valid email address.'); valid = false; }
      if (!phonePattern.test(phone)) { showError('phone', 'Please enter a valid phone number.'); valid = false; }
      if (!subject) { showError('subject', 'Please select a topic.'); valid = false; }
      if (message.length < 10) { showError('message', 'Please enter at least 10 characters.'); valid = false; }

      const fb = document.getElementById('contactFeedback');
      if (!valid) {
        fb.className = 'form-feedback error';
        fb.textContent = 'Please correct the highlighted fields and try again.';
        return;
      }

      fb.className = 'form-feedback success';
      fb.textContent = 'Thank you! Your message has been received. Our pastoral team will respond within 24 hours.';
      contactForm.reset();
    });
  }

  /* ---------- 5. Newsletter Form ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    const input = document.getElementById('newsletterEmail');
    const msg = document.getElementById('newsletterMsg');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const value = input.value.trim();

      if (!emailPattern.test(value)) {
        msg.textContent = 'Please enter a valid email address.';
        msg.style.color = '#ff00aa';
        return;
      }

      msg.textContent = 'Welcome! You are subscribed to our weekly newsletter.';
      msg.style.color = '#00d9ff';
      input.value = '';
    });
  }

  /* ---------- 6. Countdowns ---------- */
  const startCountdown = (targetISO, prefix, containerId, ongoingMsg) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const target = new Date(targetISO).getTime();
    let timer;

    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        clearInterval(timer);
        container.innerHTML = `<strong style="color:var(--cyan);width:100%;text-align:center;">${ongoingMsg}</strong>`;
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      const set = (id, val) => {
        const el = document.getElementById(prefix + '-' + id);
        if (el) el.textContent = String(val).padStart(2, '0');
      };
      set('days', days); set('hours', hours); set('mins', mins); set('secs', secs);
    };

    update();
    timer = setInterval(update, 1000);
  };

  startCountdown('2026-12-31T21:30:00+03:00', 'kesha', 'keshaCountdown', 'Crossover Kesha is Happening Now!');
  startCountdown('2027-01-04T05:30:00+03:00', 'fasting', 'fastingCountdown', '21 Days of Prayer & Fasting is Underway!');

  /* ---------- 7. Mobile Hero Adjustment ---------- */
  if (window.matchMedia('(pointer: coarse) and (orientation: portrait)').matches) {
    document.getElementById('top')?.classList.add('hero-subpage');
  }
});
