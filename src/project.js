// Halaman proyek (DESIGN.md §8 v1.5): H1 wdth 150 → 72, angka ringkasan menghitung naik,
// slider sebelum/sesudah, salin hex. Hanya font-variation & isi teks angka (lebar dikunci di CSS).
import { gsap } from 'gsap';
import { compareSlider, swatches } from './lib/widgets.js';

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'power3.out';

// Gerakan tanda tangan untuk H1. Kelas .title-pre (skrip inline di <head>) sudah membuat judul
// selebar wdth 150 sejak frame pertama, jadi tidak ada lompatan 72 → 150 sebelum animasi.
async function title() {
  const h1 = document.querySelector('.t-proj');
  if (!h1 || !root.classList.contains('title-pre')) return;
  await Promise.race([
    document.fonts.load('820 100px Anybody'),
    new Promise((r) => setTimeout(r, 1200)),
  ]).catch(() => {});
  gsap.set(h1, { '--wdth': 150 });
  root.classList.remove('title-pre');
  gsap.to(h1, { '--wdth': 72, duration: 1.2, ease: EASE, onComplete: () => gsap.set(h1, { clearProps: '--wdth' }) });
}

const fmt = (v, d) => v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

// Angka ringkasan (§5.13): menghitung naik sekali saat terlihat. Pembaca layar membaca nilai akhir
// dari teks tersembunyi; angka yang bergerak aria-hidden.
function counters() {
  const els = [...document.querySelectorAll('[data-count]')];
  if (!els.length || reduce || !('IntersectionObserver' in window)) return;
  const run = (el) => {
    const end = Number(el.dataset.count);
    const d = Number(el.dataset.decimals) || 0;
    const suffix = el.dataset.suffix || '';
    const o = { v: 0 };
    gsap.to(o, {
      v: end,
      duration: 1.4,
      ease: EASE,
      onUpdate: () => { el.textContent = fmt(o.v, d) + suffix; },
      onComplete: () => { el.textContent = fmt(end, d) + suffix; },
    });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      run(e.target);
    });
  }, { threshold: 0.6 });
  els.forEach((el) => {
    el.textContent = fmt(0, Number(el.dataset.decimals) || 0) + (el.dataset.suffix || '');
    io.observe(el);
  });
}

if (document.body.classList.contains('proyek')) {
  title();
  counters();
  compareSlider();
  swatches();
}
