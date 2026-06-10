/* ============================================
   TenderFlow — app.js
   ============================================ */

// ---- NAVBAR SCROLL EFFECT ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- MOBILE HAMBURGER ----
const hamburger = document.getElementById('hamburger-btn');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  // Animate hamburger
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// Close nav on link click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  });
});

// ---- FEATURE TABS ----
const featureNavItems = document.querySelectorAll('.feature-nav-item');
const featurePanels   = document.querySelectorAll('.feature-panel');

featureNavItems.forEach(item => {
  item.addEventListener('click', () => {
    const tab = item.dataset.tab;

    // Update sidebar active state
    featureNavItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    // Show corresponding panel
    featurePanels.forEach(panel => {
      panel.classList.remove('active');
      if (panel.id === `panel-${tab}`) {
        panel.classList.add('active');
      }
    });
  });
});

// Auto-rotate feature tabs every 5 seconds
let tabIndex = 0;
const tabs = ['rfx', 'assistant', 'knowledge', 'collab', 'proposals'];
let tabTimer = setInterval(autoRotateTabs, 5000);

function autoRotateTabs() {
  tabIndex = (tabIndex + 1) % tabs.length;
  const nextTab = document.querySelector(`[data-tab="${tabs[tabIndex]}"]`);
  if (nextTab) nextTab.click();
}

// Pause auto-rotate on hover
const featureLayout = document.querySelector('.features-layout');
if (featureLayout) {
  featureLayout.addEventListener('mouseenter', () => clearInterval(tabTimer));
  featureLayout.addEventListener('mouseleave', () => {
    clearInterval(tabTimer);
    tabTimer = setInterval(autoRotateTabs, 5000);
  });
}

// ---- PRICING TOGGLE ----
function togglePricing(period) {
  const monthlyBtn = document.getElementById('toggle-monthly');
  const annualBtn  = document.getElementById('toggle-annual');
  const priceEls   = document.querySelectorAll('.price-amount[data-monthly]');

  if (period === 'monthly') {
    monthlyBtn.classList.add('active');
    annualBtn.classList.remove('active');
    priceEls.forEach(el => {
      el.textContent = el.dataset.monthly;
    });
  } else {
    annualBtn.classList.add('active');
    monthlyBtn.classList.remove('active');
    priceEls.forEach(el => {
      el.textContent = el.dataset.annual;
    });
  }
}

// ---- DEMO FORM HANDLER ----
function handleDemoForm(e) {
  e.preventDefault();
  const btn = document.getElementById('btn-cta-submit');
  const name = document.getElementById('demo-name').value;
  btn.textContent = `Thanks ${name.split(' ')[0]}! We'll be in touch. ✓`;
  btn.style.background = '#4ade80';
  btn.style.color = '#1a1a1a';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Book My Demo →';
    btn.style.background = '';
    btn.style.color = '';
    btn.disabled = false;
    document.getElementById('demo-form').reset();
  }, 4000);
}

// ---- SCROLL ANIMATIONS ----
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.12
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, observerOptions);

// Add animation class to elements
const animateTargets = [
  '.stat-item',
  '.step-card',
  '.testimonial-card',
  '.pricing-card',
  '.feature-panel',
  '.features-header',
  '.how-section .section-title',
  '.how-section .section-subtitle',
  '.testimonials-section .section-title',
  '.pricing-section .section-title',
];

animateTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('animate-on-scroll');
    el.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(el);
  });
});

// ---- STAT NUMBER COUNTER ANIMATION ----
function animateCounter(el, target, suffix) {
  const duration = 1800;
  const start = performance.now();
  const isFloat = target % 1 !== 0;

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = isFloat
      ? (eased * target).toFixed(1)
      : Math.round(eased * target);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent.trim();
      const suffix = text.includes('%') ? '%' : text.includes('x') ? 'x' : '';
      const num = parseFloat(text.replace(/[^0-9.]/g, ''));
      if (!isNaN(num)) animateCounter(el, num, suffix);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => statObserver.observe(el));

// ---- ACTIVE NAV LINK ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < 120) current = section.getAttribute('id');
  });
  navItems.forEach(item => {
    item.style.color = '';
    if (item.getAttribute('href') === `#${current}`) {
      item.style.color = 'var(--teal)';
    }
  });
});

// ---- SMOOTH HOVER RIPPLE ON CTA BUTTON ----
document.querySelectorAll('.btn-hero, .btn-demo, .btn-panel-primary').forEach(btn => {
  btn.addEventListener('mouseenter', function(e) {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.15);
      width: 10px; height: 10px;
      top: ${e.clientY - rect.top - 5}px;
      left: ${e.clientX - rect.left - 5}px;
      transform: scale(0);
      animation: rippleOut 0.5s ease forwards;
      pointer-events: none;
    `;
    if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleOut {
    to { transform: scale(30); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ---- PAGE LOAD ANIMATION ----
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.3s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 50);
});

console.log('%cTenderFlow 🌊', 'color: #0D7377; font-size: 24px; font-weight: bold;');
console.log('%cAI-Powered Tender & Proposal Response Platform', 'color: #4a4a5a; font-size: 14px;');
