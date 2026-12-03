/* Edit the public studio contact details here. The site does not collect visitor data. */
const STUDIO = {
  email: 'oddissin@gmail.com',
  telegram: 'oddissin',
  phone: '+79891911005'
};

const html = document.documentElement;
const queryTheme = new URLSearchParams(location.search).get('theme');
const initialTheme = queryTheme || html.dataset.theme || 'light';
html.dataset.theme = initialTheme === 'dark' ? 'dark' : 'light';

function syncThemeControl() {
  const isDark = html.dataset.theme === 'dark';
  document.querySelectorAll('.theme-label').forEach(el => { el.textContent = isDark ? 'Светлая тема' : 'Тёмная тема'; });
  document.querySelectorAll('.theme-icon').forEach(el => { el.textContent = isDark ? '☼' : '◐'; });
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#11110f' : '#f2eee7');
}
document.querySelectorAll('.theme-toggle').forEach(button => button.addEventListener('click', () => {
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  syncThemeControl();
}));
syncThemeControl();

const links = {
  email: `mailto:${STUDIO.email}`,
  telegram: `https://t.me/${STUDIO.telegram}`,
  phone: `tel:${STUDIO.phone}`
};
document.querySelectorAll('[data-contact="emailLink"]').forEach(el => el.href = links.email);
document.querySelectorAll('[data-contact="email"]').forEach(el => el.textContent = `${STUDIO.email} ↗`);
document.querySelectorAll('[data-contact="telegram"]').forEach(el => { el.href = links.telegram; el.querySelector('b').textContent = `@${STUDIO.telegram} ↗`; });
document.querySelectorAll('[data-contact="phoneLink"]').forEach(el => el.href = links.phone);
document.querySelectorAll('[data-contact="phone"]').forEach(el => el.textContent = `${STUDIO.phone.replace('+7','+7 ').replace(/(\d{3})(\d{3})(\d{2})(\d{2})$/,'$1-$2-$3-$4')} ↗`);

const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
function closeMenu() {
  mobileMenu?.classList.remove('is-open');
  mobileMenu?.setAttribute('aria-hidden', 'true');
  menuButton?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  mobileMenu?.classList.toggle('is-open', open);
  mobileMenu?.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('menu-open', open);
});
mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.getElementById('year').textContent = new Date().getFullYear();
