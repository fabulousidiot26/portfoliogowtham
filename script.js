/**
 * ==========================================================================
 * Gowtham kumar V - Hacker Portfolio Interactive Logic
 * Matrix Digital Rain, Nav Scrollspy, Modal Previews, and Contact Transmissions
 * ==========================================================================
 */

// User Configuration (Easily update your links and profiles here!)
const USER_CONFIG = {
  name: "Gowtham kumar V",
  github: "https://github.com/fabulousidiot26",
  linkedin: "https://www.linkedin.com/in/gowtham-kumar-771724376",
  instagram: "https://www.instagram.com/fabulous_.idiot_?igsi=aDE1Zzd3amNpcTMw",
  email: "fabulousidiot26@gmail.com"
};

/* ==========================================================================
   Matrix Rain Canvas Engine
   ========================================================================== */
function initMatrixRain() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Matrix characters: Katakana, Latin, Numbers, Symbols
  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF$#@%&*+-/<>~^';
  const fontSize = 14;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = [];

  function resetDrops() {
    columns = Math.floor(canvas.width / fontSize);
    drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * -100);
    }
  }

  resetDrops();
  window.addEventListener('resize', resetDrops);

  function drawMatrix() {
    // Semi-transparent black rectangle to create trailing fade effect
    ctx.fillStyle = 'rgba(3, 6, 7, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // Leading character glows brighter white-green
      if (Math.random() > 0.85) {
        ctx.fillStyle = '#bbf7d0';
        ctx.shadowColor = '#4ade80';
        ctx.shadowBlur = 8;
      } else {
        ctx.fillStyle = '#10b981';
        ctx.shadowBlur = 0;
      }

      ctx.fillText(char, x, y);

      // Reset drop to top with random delay after going offscreen
      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i]++;
    }

    requestAnimationFrame(drawMatrix);
  }

  requestAnimationFrame(drawMatrix);
}

/* ==========================================================================
   Navigation Scroll & Active Links
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // ScrollSpy active link detection
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile Menu Toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   Certificate Modal Functions
   ========================================================================== */
function openCertModal(title, date, description) {
  const modal = document.getElementById('cert-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDisplayTitle = document.getElementById('modal-display-title');
  const modalDate = document.getElementById('modal-date');
  const modalDesc = document.getElementById('modal-desc');

  if (modalTitle) modalTitle.textContent = title;
  if (modalDisplayTitle) modalDisplayTitle.textContent = title;
  if (modalDate) modalDate.textContent = date;
  if (modalDesc) modalDesc.textContent = description;

  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCertModal(event) {
  if (event && event.target !== event.currentTarget && !event.target.classList.contains('modal-close')) {
    return;
  }
  const modal = document.getElementById('cert-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCertModal();
  }
});

/* ==========================================================================
   Contact Terminal Form Transmission
   ========================================================================== */
function handleContactSubmit(event) {
  event.preventDefault();

  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const feedback = document.getElementById('form-feedback');

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;

  // Visual simulation of transmission
  submitBtn.disabled = true;
  submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Encrypting &amp; Transmitting...</span>`;
  feedback.className = 'form-feedback';
  feedback.style.display = 'none';

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `<i class="fa-solid fa-check"></i> <span>Transmission Delivered</span>`;
    
    feedback.className = 'form-feedback success';
    feedback.innerHTML = `[SUCCESS] Message packet dispatched! Opening default mail client for: <strong>${USER_CONFIG.email}</strong>`;

    // Construct mailto link
    const mailtoUrl = `mailto:${USER_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;
    window.location.href = mailtoUrl;

    form.reset();

    setTimeout(() => {
      submitBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> <span>Send Transmission</span>`;
    }, 4000);
  }, 1000);
}

/* ==========================================================================
   Initialize Everything on DOM Load
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initMatrixRain();
  initNavigation();

  // Set current year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
