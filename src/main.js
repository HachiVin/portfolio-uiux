import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './hero.js';

// Navbar (DESIGN §5.1): di beranda transparan + teks kertas selama di atas hero tinta,
// lalu latar kertas setelah lewat hero. Halaman lain: solid setelah scroll.
const header = document.querySelector('[data-header]');
const heroSection = document.querySelector('[data-hero]');
if (header && heroSection) {
  const navH = header.getBoundingClientRect().height;
  new IntersectionObserver(([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting), {
    rootMargin: `-${Math.round(navH)}px 0px 0px 0px`,
  }).observe(heroSection);
} else if (header) {
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// Salin email (PRD §7, DESIGN §5.10): ikon mail → check 2 detik + pesan aria-live.
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  const ok = document.execCommand('copy');
  field.remove();
  if (!ok) throw new Error('copy gagal');
}

document.querySelectorAll('[data-copy-email]').forEach((button) => {
  const status = document.getElementById(button.dataset.status);
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await copyText(button.dataset.copyEmail);
      button.classList.add('is-copied');
      if (status) status.textContent = 'Email disalin';
    } catch {
      if (status) status.textContent = 'Gagal menyalin. Pilih alamat di atas lalu salin manual.';
    }
    timer = setTimeout(() => {
      button.classList.remove('is-copied');
      if (status) status.textContent = '';
    }, 2000);
  });
});
