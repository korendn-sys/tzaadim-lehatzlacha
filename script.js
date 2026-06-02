// ===================================================
// BACK TO TOP BUTTON
// ===================================================

const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===================================================
// NAVBAR: scroll effect + mobile toggle
// ===================================================

const navbar   = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

// Sticky navbar styling on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile hamburger toggle
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', false);
  }
});

// ===================================================
// SMOOTH SCROLL for anchor links
// ===================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const offset = 80; // navbar height compensation
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ===================================================
// SCROLL REVEAL (Intersection Observer)
// ===================================================

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once revealed, no need to keep observing
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  }
);

// Observe all elements with class 'reveal'
document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ===================================================
// CONTACT FORM VALIDATION
// ===================================================

const contactForm  = document.getElementById('contactForm');
const formSuccess  = document.getElementById('formSuccess');
const submitBtn    = document.getElementById('submitBtn');

// Hebrew validation messages
const MESSAGES = {
  nameRequired:    'נא להכניס שם מלא',
  nameShort:       'השם חייב להכיל לפחות 2 תווים',
  ageRequired:     'נא לבחור גיל',
  messageRequired: 'נא לכתוב הודעה',
  messageShort:    'ההודעה חייבת להכיל לפחות 5 תווים',
};

// Validate a single field and show/clear its error
function validateField(id, rules) {
  const input  = document.getElementById(id);
  const error  = document.getElementById(id + 'Error');
  const value  = input.value.trim();

  for (const { test, message } of rules) {
    if (!test(value)) {
      error.textContent = message;
      input.classList.add('error');
      return false;
    }
  }

  error.textContent = '';
  input.classList.remove('error');
  return true;
}

const fieldRules = {
  name: [
    { test: v => v.length > 0,  message: MESSAGES.nameRequired },
    { test: v => v.length >= 2, message: MESSAGES.nameShort    },
  ],
  age: [
    { test: v => v.length > 0, message: MESSAGES.ageRequired },
  ],
  message: [
    { test: v => v.length > 0,  message: MESSAGES.messageRequired },
    { test: v => v.length >= 5, message: MESSAGES.messageShort    },
  ],
};

// Live validation on blur
['name', 'age', 'message'].forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener('blur', () => {
    validateField(id, fieldRules[id]);
  });
  input.addEventListener('change', () => {
    if (input.classList.contains('error')) {
      validateField(id, fieldRules[id]);
    }
  });
  input.addEventListener('input', () => {
    if (input.classList.contains('error')) {
      validateField(id, fieldRules[id]);
    }
  });
});

// Form submit
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Validate all fields
  const nameOk    = validateField('name',    fieldRules.name);
  const ageOk     = validateField('age',     fieldRules.age);
  const messageOk = validateField('message', fieldRules.message);

  if (!nameOk || !ageOk || !messageOk) return;

  // Submit the form to FormSubmit.co — sends real email to korendn@gmail.com
  submitBtn.disabled = true;
  submitBtn.querySelector('.btn-text').textContent = 'שולח...';
  contactForm.submit();
});

// ===================================================
// BUTTON RIPPLE EFFECT (optional tactile feedback)
// ===================================================

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    // Skip if it is a submit button that is processing
    if (this.disabled) return;

    const rect   = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size   = Math.max(rect.width, rect.height);
    const x      = e.clientX - rect.left  - size / 2;
    const y      = e.clientY - rect.top   - size / 2;

    ripple.style.cssText = `
      position:absolute;
      width:${size}px;
      height:${size}px;
      top:${y}px;
      left:${x}px;
      border-radius:50%;
      background:rgba(255,255,255,0.25);
      transform:scale(0);
      animation:rippleAnim 0.55s ease-out;
      pointer-events:none;
    `;

    // Ensure button has relative positioning for ripple
    if (getComputedStyle(this).position === 'static') {
      this.style.position = 'relative';
    }
    this.style.overflow = 'hidden';

    this.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// Inject ripple keyframes into <head> once
const rippleStyle = document.createElement('style');
rippleStyle.textContent = '@keyframes rippleAnim { to { transform:scale(2.5); opacity:0; } }';
document.head.appendChild(rippleStyle);

// ===================================================
// ACTIVE NAV LINK HIGHLIGHTING on scroll
// ===================================================

const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active-nav'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active-nav');
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(s => sectionObserver.observe(s));

// Inject active nav style
const activeNavStyle = document.createElement('style');
activeNavStyle.textContent = `
  .navbar.scrolled .nav-links a.active-nav { color: var(--primary); font-weight: 700; }
  .nav-links a.active-nav { color: #fff; font-weight: 700; }
`;
document.head.appendChild(activeNavStyle);
