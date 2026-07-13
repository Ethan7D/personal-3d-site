/* ========================================
   Shared JS - Navigation, Cursor, Scroll Reveal
   Loaded on every page via <script>
   ======================================== */

/* ---------- Custom Cursor ---------- */
function initCursor() {
  // Skip on touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  const ring = document.createElement('div');
  ring.className = 'custom-cursor-ring';
  document.body.appendChild(cursor);
  document.body.appendChild(ring);

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effects on interactive elements
  const hoverSelectors = 'a, button, .project-card, .blog-card, .flip-card, .filter-btn, .nav-link, .stat-card, input, textarea, .card';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverSelectors)) {
      cursor.classList.add('hovering');
      ring.classList.add('hovering');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverSelectors)) {
      cursor.classList.remove('hovering');
      ring.classList.remove('hovering');
    }
  });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    ring.style.opacity = '1';
  });
}

/* ---------- Navigation ---------- */
function initNav() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu
  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      links.classList.toggle('open');
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle && toggle.classList.remove('active');
      links && links.classList.remove('open');
    });
  });

  // Highlight active page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Trigger skill bar animations
        if (entry.target.classList.contains('skill-item')) {
          const fill = entry.target.querySelector('.skill-fill');
          if (fill) {
            const level = fill.getAttribute('data-level');
            fill.style.width = level + '%';
          }
        }
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ---------- Typewriter Effect (with cancellation) ---------- */
let _twToken = 0;
function initTypewriter(element, texts, speed = 80, pause = 2000) {
  if (!element) return;
  const myToken = ++_twToken;
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    if (myToken !== _twToken) return; // superseded by a newer call
    const currentText = texts[textIndex];

    if (isDeleting) {
      charIndex--;
      element.textContent = currentText.substring(0, charIndex);
    } else {
      charIndex++;
      element.textContent = currentText.substring(0, charIndex);
    }

    let delay = isDeleting ? speed / 2 : speed;

    if (!isDeleting && charIndex === currentText.length) {
      delay = pause;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      delay = 300;
    }

    setTimeout(type, delay);
  }
  type();
}

/* ---------- 3D Tilt Effect for Cards ---------- */
function initTiltCards() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty('--mx', (x / rect.width * 100) + '%');
      card.style.setProperty('--my', (y / rect.height * 100) + '%');

      const glare = card.querySelector('.glare');
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${x / rect.width * 100}% ${y / rect.height * 100}%, rgba(255,255,255,0.08), transparent 50%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ---------- Auto Init on DOM Ready ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNav();
  initScrollReveal();
  initTiltCards();

  // Typewriter on hero subtitle (bilingual)
  startTypewriter();

  // Re-init typewriter on language change
  window.addEventListener('langchange', () => {
    startTypewriter();
  });
});

function startTypewriter() {
  const tw = document.querySelector('[data-typewriter]');
  if (tw && typeof PROFILE !== 'undefined' && typeof I18N !== 'undefined') {
    const texts = PROFILE.taglines.map(t => I18N.tr(t));
    initTypewriter(tw, texts);
  }
}
