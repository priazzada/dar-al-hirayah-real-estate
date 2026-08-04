const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const reveals = document.querySelectorAll('.reveal');
const projectLinks = document.querySelectorAll('[data-project]');
const projectSelect = document.getElementById('project-select');
const hero = document.querySelector('.hero');
const skyline = document.querySelector('.hero-skyline');
const glows = document.querySelectorAll('.hero-glow');

const onScroll = () => {
  if (window.scrollY > 18) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};

window.addEventListener('scroll', onScroll);
onScroll();

menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open');
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach((item) => revealObserver.observe(item));

projectLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (projectSelect) {
      projectSelect.value = link.dataset.project || '';
    }
  });
});

hero?.addEventListener('mousemove', (event) => {
  const rect = hero.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  if (skyline) {
    skyline.style.transform = `translate(${x * 16}px, ${14 + y * 8}px)`;
  }
  glows.forEach((glow, index) => {
    const factor = index === 0 ? 14 : -10;
    glow.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

hero?.addEventListener('mouseleave', () => {
  if (skyline) skyline.style.transform = 'translateY(14px)';
  glows.forEach((glow) => glow.style.transform = 'translate(0,0)');
});
