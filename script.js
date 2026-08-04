const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

document.querySelectorAll('[data-project]').forEach((link) => {
  link.addEventListener('click', () => {
    const select = document.querySelector('#interest');
    if (select) select.value = link.dataset.project;
  });
});

const form = document.querySelector('#leadForm');
const status = document.querySelector('#formStatus');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = `Dubai Property Inquiry — ${data.get('interest')}`;
  const body = [
    `Name: ${data.get('name')}`,
    `Phone / WhatsApp: ${data.get('phone')}`,
    `Email: ${data.get('email')}`,
    `Interest: ${data.get('interest')}`,
    '',
    `Message: ${data.get('message') || 'No additional message provided.'}`
  ].join('\n');

  status.textContent = 'Opening your email app…';
  window.location.href = `mailto:inquirenow@daralhirayah.com?cc=adminsupport@daralhirayah.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
