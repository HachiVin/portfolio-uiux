// Interaksi bersama beranda & halaman proyek: slider sebelum/sesudah (§5.5) dan salin hex (§5.6).
import { copyText } from './copy.js';

// Slider sebelum/sesudah (§5.5): mouse, sentuh, keyboard ←/→ Home/End.
export function compareSlider() {
  document.querySelectorAll('[data-compare]').forEach((box) => {
    const handle = box.querySelector('[data-compare-handle]');
    const set = (v) => {
      const p = Math.round(Math.max(0, Math.min(100, v)));
      box.style.setProperty('--p', p);
      handle.setAttribute('aria-valuenow', p);
      handle.setAttribute('aria-valuetext', `${p}% tampilan sebelum`);
    };
    const fromX = (x) => {
      const r = box.getBoundingClientRect();
      set(((x - r.left) / r.width) * 100);
    };
    let drag = false;
    box.addEventListener('pointerdown', (e) => {
      drag = true;
      box.setPointerCapture(e.pointerId);
      fromX(e.clientX);
    });
    box.addEventListener('pointermove', (e) => { if (drag) fromX(e.clientX); });
    const end = () => { drag = false; };
    box.addEventListener('pointerup', end);
    box.addEventListener('pointercancel', end);
    handle.addEventListener('keydown', (e) => {
      const now = Number(handle.getAttribute('aria-valuenow'));
      const step = e.shiftKey ? 10 : 5;
      const keys = { ArrowLeft: now - step, ArrowDown: now - step, ArrowRight: now + step, ArrowUp: now + step, Home: 0, End: 100 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      set(keys[e.key]);
    });
  });
}

// Keping palet (§5.6): klik/Enter → salin hex + pesan aria-live.
export function swatches() {
  const status = document.getElementById('status-hex');
  let timer;
  document.querySelectorAll('.swatch[data-hex]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await copyText(btn.dataset.hex);
        if (status) status.textContent = `Disalin: ${btn.dataset.hex}`;
      } catch {
        if (status) status.textContent = 'Gagal menyalin.';
      }
      timer = setTimeout(() => { if (status) status.textContent = ''; }, 2000);
    });
  });
}
