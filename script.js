const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.textContent = isOpen ? 'Close' : 'Menu';
  });
}

document.querySelectorAll('.site-nav a').forEach(link => link.addEventListener('click', () => {
  nav?.classList.remove('open');
  if (menuButton) { menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = 'Menu'; }
}));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector('.contact-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const message = form.querySelector('.form-message');
  message.textContent = `Thank you, ${form.elements.name.value.trim()} — your enquiry has been received.`;
  form.reset();
});
