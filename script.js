const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 30));
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('leadForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Dubai property inquiry from ${data.get('name')}`);
  const body = encodeURIComponent([
    `Name: ${data.get('name')}`,
    `Phone / WhatsApp: ${data.get('phone')}`,
    `Email: ${data.get('email')}`,
    `Interest: ${data.get('interest')}`,
    '',
    data.get('message') || 'No additional message.'
  ].join('\n'));
  window.location.href = `mailto:charmaine@example.com?subject=${subject}&body=${body}`;
});
