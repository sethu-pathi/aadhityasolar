/* ================================================
   Aadhitya Solar — main.js
   ================================================ */

// ===== PAGE LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
  }, 1600);
});

// ===== CUSTOM CURSOR =====
const dot  = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  if (dot) { dot.style.left = mouseX + 'px'; dot.style.top = mouseY + 'px'; }
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.14;
  ringY += (mouseY - ringY) * 0.14;
  if (ring) { ring.style.left = ringX + 'px'; ring.style.top = ringY + 'px'; }
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .service-card, .why-item, .contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => ring && ring.classList.add('hovered'));
  el.addEventListener('mouseleave', () => ring && ring.classList.remove('hovered'));
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER =====
function toggleMenu() {
  document.getElementById('hamburger').classList.toggle('open');
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
}
window.toggleMenu = toggleMenu;
window.closeMenu  = closeMenu;

// ===== HERO CANVAS — PARTICLES =====
(function() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [], W, H;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x  = Math.random() * W;
      this.y  = init ? Math.random() * H : H + 10;
      this.r  = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = -(Math.random() * 0.8 + 0.3);
      this.alpha = Math.random() * 0.5 + 0.15;
      this.life = 1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      this.life -= 0.0025;
      if (this.y < -10 || this.life <= 0) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.life * this.alpha;
      ctx.fillStyle = '#F5B800';
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // Shooting stars
  const stars = [];
  class Star {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H * 0.6;
      this.len = Math.random() * 80 + 40;
      this.speed = Math.random() * 4 + 3;
      this.alpha = 0;
      this.fade = false;
      this.delay = Math.random() * 6000;
      this.timer = 0;
      this.active = false;
    }
    update(dt) {
      this.timer += dt;
      if (this.timer < this.delay) return;
      this.active = true;
      if (!this.fade) { this.alpha += 0.04; if (this.alpha >= 0.7) this.fade = true; }
      else            { this.alpha -= 0.02; }
      this.x += this.speed; this.y += this.speed * 0.35;
      if (this.alpha <= 0) this.reset();
    }
    draw() {
      if (!this.active || this.alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.strokeStyle = 'rgba(245,184,0,0.8)';
      ctx.lineWidth   = 1.5;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x - this.len * 0.7, this.y - this.len * 0.25);
      ctx.stroke();
      ctx.restore();
    }
  }

  function init() {
    particles = [];
    for (let i = 0; i < 90; i++) particles.push(new Particle());
    stars.length = 0;
    for (let i = 0; i < 5; i++) stars.push(new Star());
  }

  let last = performance.now();
  function loop(now) {
    const dt = now - last; last = now;
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    stars.forEach(s => { s.update(dt); s.draw(); });
    requestAnimationFrame(loop);
  }

  resize(); init(); requestAnimationFrame(loop);
  window.addEventListener('resize', () => { resize(); init(); });
})();

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// ===== STAGGERED CARDS =====
document.querySelectorAll('.services-grid .service-card').forEach((card, i) => {
  card.style.transitionDelay = (i * 0.08) + 's';
});
document.querySelectorAll('.why-grid .why-item').forEach((item, i) => {
  item.style.transitionDelay = (i * 0.1) + 's';
});
document.querySelectorAll('.contact-card').forEach((card, i) => {
  card.style.transitionDelay = (i * 0.1) + 's';
});

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.stat-num');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.done) {
      e.target.dataset.done = '1';
      const target   = parseInt(e.target.dataset.target);
      const suffix   = e.target.dataset.suffix || '';
      const duration = 1800;
      const start    = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const v = 1 - Math.pow(1 - p, 3);
        e.target.textContent = Math.floor(v * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else e.target.textContent = target + suffix;
      }
      requestAnimationFrame(tick);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

// ===== TILT EFFECT ON SERVICE CARDS =====
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r   = card.getBoundingClientRect();
    const x   = e.clientX - r.left - r.width  / 2;
    const y   = e.clientY - r.top  - r.height / 2;
    const rx  = -(y / r.height) * 10;
    const ry  =  (x / r.width)  * 10;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== TEXT TYPEWRITER IN HERO =====
(function() {
  const el = document.getElementById('heroTyped');
  if (!el) return;
  const words = ['Homes', 'Farms', 'Factories', 'Businesses'];
  let wi = 0, ci = 0, deleting = false;
  function type() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) { deleting = true; setTimeout(type, 1600); return; }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(type, deleting ? 70 : 120);
  }
  type();
})();

// ===== MAGNETIC BUTTONS =====
document.querySelectorAll('.btn-primary, .btn-whatsapp, .btn-submit, .nav-cta').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r  = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width  / 2);
    const dy = e.clientY - (r.top  + r.height / 2);
    btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px) translateY(-3px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

// ===== ENQUIRY FORM =====
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const fields = ['name','phone','email','city','install_type','roof_area'];
    let valid = true;
    fields.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove('error');
        if (!el.value.trim()) { el.classList.add('error'); valid = false; }
      }
    });
    if (!valid) {
      this.classList.add('shake');
      setTimeout(() => this.classList.remove('shake'), 600);
      return;
    }
    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const email   = document.getElementById('email').value.trim();
    const city    = document.getElementById('city').value.trim();
    const type    = document.getElementById('install_type').value;
    const area    = document.getElementById('roof_area').value.trim();
    const msg     = document.getElementById('message').value.trim();
    const waMsg   = `Hello Aadhitya Solar! 🌞\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nLocation: ${city}\nInstallation Type: ${type}\nRoof Area: ${area} sqft\nMessage: ${msg || 'No additional message'}`;
    window.open('https://wa.me/916385071787?text=' + encodeURIComponent(waMsg), '_blank');
  });
  document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('input', () => input.classList.remove('error'));
  });
}

// ===== ACTIVE NAV HIGHLIGHT ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + sec.id) a.classList.add('active');
      });
    }
  });
}, { passive: true });
