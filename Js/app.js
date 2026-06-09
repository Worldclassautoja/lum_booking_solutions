/* =============================================
   LUMO Creative Solutions — app.js
   ============================================= */

// ---- NAVIGATION SCROLL ----
(function () {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ---- MOBILE MENU ----
(function () {
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('mobileMenu');
  if (!burger || !menu) return;

  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    // animate burger lines
    const spans = burger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!burger.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    }
  });
})();

// ---- SCROLL FADE-IN ANIMATIONS ----
(function () {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
    observer.observe(el);
  });
})();

// ---- COUNTER ANIMATION ----
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.parentElement.querySelector('.stat__lbl')?.textContent.includes('%') ? '+' : '+';
    const duration = 1600;
    const step = target / (duration / 16);
    let current = 0;

    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + (target >= 100 ? '%' : '+');
      if (current < target) requestAnimationFrame(tick);
      else el.textContent = target + (target >= 100 ? '%' : '+');
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

// ---- PORTFOLIO FILTER ----
(function () {
  const filterBtns = document.querySelectorAll('.f-btn');
  const cards = document.querySelectorAll('.port-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cat = card.dataset.category;
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeUp 0.38s ease both';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

// ---- SERVICE CHECKBOXES ----
(function () {
  const items = document.querySelectorAll('.chk-item');
  items.forEach(item => {
    const cb = item.querySelector('input[type=checkbox]');
    if (!cb) return;
    cb.addEventListener('change', () => {
      item.classList.toggle('selected', cb.checked);
    });
  });
})();

// ---- RADIO ITEMS ----
window.selectRadio = function (el) {
  const group = el.closest('.radio-group');
  if (!group) return;
  group.querySelectorAll('.radio-item').forEach(r => r.classList.remove('selected'));
  el.classList.add('selected');
  const radio = el.querySelector('input[type=radio]');
  if (radio) radio.checked = true;
};

// ---- BOOKING WIZARD ----
let currentStep = 1;
const TOTAL_STEPS = 3;

function showStep(step) {
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const stepEl = document.getElementById('step' + i);
    if (stepEl) stepEl.classList.toggle('active', i === step);

    const indicator = document.getElementById('bstep' + i);
    if (indicator) {
      indicator.classList.remove('active', 'done');
      if (i < step) indicator.classList.add('done');
      if (i === step) indicator.classList.add('active');
    }
  }

  // Update step bar line colours
  const bar = document.getElementById('stepsBar');
  if (bar) {
    const before = bar.querySelector('::before');
    // handled via CSS done class
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function validateStep(step) {
  if (step === 1) {
    const fname = document.getElementById('b-fname')?.value.trim();
    const lname = document.getElementById('b-lname')?.value.trim();
    const email = document.getElementById('b-email')?.value.trim();
    const phone = document.getElementById('b-phone')?.value.trim();
    if (!fname || !lname) { alert('Please enter your full name.'); return false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('Please enter a valid email address.'); return false; }
    if (!phone) { alert('Please enter your phone number.'); return false; }
    return true;
  }
  if (step === 2) {
    const type = document.getElementById('b-type')?.value;
    const desc = document.getElementById('b-desc')?.value.trim();
    if (!type) { alert('Please select a project type.'); return false; }
    if (!desc) { alert('Please describe your project.'); return false; }
    return true;
  }
  if (step === 3) {
    const date = document.getElementById('b-date')?.value;
    if (!date) { alert('Please select a preferred start date.'); return false; }
    const today = new Date().toISOString().split('T')[0];
    if (date < today) { alert('Please select a future date.'); return false; }
    return true;
  }
  return true;
}

window.nextStep = function (step) {
  if (!validateStep(step)) return;
  currentStep = step + 1;
  showStep(currentStep);
};

window.prevStep = function (step) {
  currentStep = step - 1;
  showStep(currentStep);
};

window.submitBooking = function () {
  if (!validateStep(3)) return;

  // Hide all steps, show success
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const stepEl = document.getElementById('step' + i);
    if (stepEl) stepEl.classList.remove('active');
  }
  const success = document.getElementById('bookingSuccess');
  if (success) success.classList.add('show');

  // Update step indicators to done
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const ind = document.getElementById('bstep' + i);
    if (ind) { ind.classList.remove('active'); ind.classList.add('done'); }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Set min date for booking date picker to today
(function () {
  const dateInput = document.getElementById('b-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
})();

// ---- CONTACT FORM ----
(function () {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');
  if (!form || !success) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#c-name')?.value.trim();
    const email = form.querySelector('#c-email')?.value.trim();
    const type = form.querySelector('#c-type')?.value;
    const message = form.querySelector('#c-message')?.value.trim();

    if (!name) { alert('Please enter your name.'); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('Please enter a valid email.'); return; }
    if (!type) { alert('Please select a project type.'); return; }
    if (!message) { alert('Please enter your message.'); return; }

    // Simulate submission
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      success.classList.add('show');
    }, 900);
  });
})();

// ---- SET ACTIVE NAV BASED ON CURRENT PAGE ----
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link:not(.nav__book), .nav__mobile-menu .nav__link:not(.nav__book)').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('active');
    else link.classList.remove('active');
  });
})();
