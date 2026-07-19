const body = document.body;
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const loadingScreen = document.querySelector('.loading-screen');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.querySelector('.back-to-top');
const year = document.getElementById('year');
const contactForm = document.getElementById('contactForm');
const formStatus = document.querySelector('.form-status');
const revealElements = document.querySelectorAll('.reveal');
const progressBars = document.querySelectorAll('.progress-bar span');

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
  body.setAttribute('data-theme', 'dark');
  themeIcon.textContent = '🌙';
} else {
  body.setAttribute('data-theme', 'light');
  themeIcon.textContent = '☀';
}

window.addEventListener('load', () => {
  loadingScreen.classList.add('hidden');
  setTimeout(() => loadingScreen.remove(), 400);
});

themeToggle.addEventListener('click', () => {
  const currentTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', currentTheme);
  localStorage.setItem('portfolio-theme', currentTheme);
  themeIcon.textContent = currentTheme === 'dark' ? '🌙' : '☀';
});

navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 600);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

year.textContent = new Date().getFullYear();

const words = ['HTML5, CSS3, and JavaScript.', 'modern web interfaces.', 'clean, scalable solutions.'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingTarget = document.getElementById('typing-text');

function typeLoop() {
  const currentWord = words[wordIndex];
  typingTarget.textContent = isDeleting
    ? currentWord.substring(0, charIndex--)
    : currentWord.substring(0, charIndex++);

  if (!isDeleting && charIndex > currentWord.length) {
    isDeleting = true;
    setTimeout(typeLoop, 1000);
    return;
  }

  if (isDeleting && charIndex < 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeLoop, isDeleting ? 70 : 100);
}
typeLoop();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const progressObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.progress-bar span');
        if (bar) {
          const width = bar.getAttribute('data-width');
          bar.style.width = width + '%';
        }
      }
    });
  },
  { threshold: 0.35 }
);

progressBars.forEach((bar) => progressObserver.observe(bar.closest('.skill-card')));

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = 'Thanks for your message — I will get back to you soon.';
  contactForm.reset();
});

const cards = document.querySelectorAll('.project-card, .skill-card, .about-card, .achievement-card, .contact-card, .contact-form');
cards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 45}ms`;
});
