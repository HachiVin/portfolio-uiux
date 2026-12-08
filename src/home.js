// Beranda gelap (DESIGN.md v1.4): gerak scroll, kartu bertumpuk, Proses horizontal, cincin skor,
// tilt + lencana, slider sebelum/sesudah, salin hex. Hanya transform / opacity / font-variation.
// Library: GSAP + ScrollTrigger (posisi mendarat dihitung langsung, tanpa plugin lain).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { copyText } from './lib/copy.js';

const MOTION = '(prefers-reduced-motion: no-preference)';
const DESKTOP = `(min-width: 1024px) and ${MOTION}`;
const MOBILE = `(max-width: 1023px) and ${MOTION}`;
const FINE = `(min-width: 1024px) and (hover: hover) and (pointer: fine) and ${MOTION}`;
const EASE = 'power3.out';

function init() {
  const mm = gsap.matchMedia();

  // ── Gerakan tanda tangan: H2 wdth 150 → 72, sekali saat masuk layar ──
  mm.add(MOTION, () => {
    document.querySelectorAll('[data-signature]').forEach((h) => {
      gsap.set(h, { '--wdth': 150 });
      ScrollTrigger.create({
        trigger: h,
        start: 'top 88%',
        once: true,
        refreshPriority: -1, // dihitung setelah pin (hero, Proses) supaya posisinya benar
        onEnter: () => gsap.to(h, { '--wdth': 72, duration: 1.1, ease: EASE }),
      });
    });
    // Kontak: 72 → 120 → 72 saat section masuk layar.
    const contactTitle = document.querySelector('#kontak-judul');
    if (contactTitle) {
      ScrollTrigger.create({
        trigger: '[data-contact]',
        start: 'top 70%',
        once: true,
        refreshPriority: -1,
        onEnter: () => gsap.timeline()
          .to(contactTitle, { '--wdth': 120, duration: 0.6, ease: EASE })
          .to(contactTitle, { '--wdth': 72, duration: 0.6, ease: EASE }),
      });
    }
  });

  // ── Desktop: hero fase 3 + kartu bertumpuk + Proses horizontal ──
  mm.add(DESKTOP, () => {
    const cleanups = [heroPhase3(), workStack(), processHorizontal()];
    return () => cleanups.forEach((fn) => fn && fn());
  });

  // ── HP: cincin skor dipicu scroll vertikal biasa ──
  mm.add(MOBILE, () => {
    ringsOnEnter({ trigger: document.querySelector('[data-scores]'), start: 'top 80%' });
  });

  // ── Desktop pointer halus: tilt + lencana kartu, dek foto ikut kursor ──
  mm.add(FINE, () => {
    const cleanups = [workTilt(), photoTilt()];
    return () => cleanups.forEach((fn) => fn && fn());
  });

  compareSlider();
  swatches();
}

// ─────────────────────────────────────────────────────────────
// Hero fase 3 (§7.2): pin ±150vh; dek lurus, Suite & katalog menembus kamera,
// lalu Wastu Bali & ARKANA mendarat tepat di gambar kartu proyek.
function heroPhase3() {
  const hero = document.querySelector('[data-hero]');
  const rig = hero?.querySelector('[data-deck-rig]');
  const cards = hero ? [...hero.querySelectorAll('[data-deck-card]')] : [];
  const targets = [...document.querySelectorAll('[data-land-target]')];
  if (!hero || !rig || cards.length < 4 || targets.length < 2) return null;
  const copy = hero.querySelectorAll('.hero__title, .hero__copy, .deck__note');

  const tl = gsap.timeline({
    scrollTrigger: { trigger: hero, start: 'top top', end: '+=150%', pin: true, scrub: 0.5, invalidateOnRefresh: true },
  });
  tl.to(rig, { '--flat': 0, ease: 'power1.inOut', duration: 1 }, 0)
    .to(copy, { opacity: 0, y: -48, ease: 'power1.in', duration: 0.6 }, 0)
    .to(cards[2], { '--sz': '1900px', opacity: 0, ease: 'power2.in', duration: 0.9 }, 0.05)
    .to(cards[3], { '--sz': '2200px', opacity: 0, ease: 'power2.in', duration: 0.9 }, 0)
    .to(cards[1], { '--sz': '110px', ease: 'power1.inOut', duration: 1 }, 0);
  const pin = tl.scrollTrigger;

  // Salinan di lapisan fixed: posisi = interpolasi antara kartu dek dan gambar kartu proyek,
  // keduanya dibaca langsung tiap frame (keduanya ikut bergerak saat scroll).
  const faces = [cards[0], cards[1]].map((c) => c.querySelector('.deck__face'));
  const ghosts = faces.map((face) => {
    const g = document.createElement('div');
    g.className = 'land-ghost';
    g.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    const src = face.querySelector('img');
    img.src = src.currentSrc || src.src;
    g.append(img);
    document.body.append(g);
    return g;
  });
  const ease = gsap.parseEase('power2.inOut');
  const root = document.documentElement;

  const render = (p) => {
    const flying = p > 0 && p < 1;
    root.toggleAttribute('data-landing', flying);
    faces.forEach((face, i) => {
      const ghost = ghosts[i];
      const target = targets[i];
      face.style.visibility = p > 0 ? 'hidden' : '';
      target.style.opacity = flying ? '0' : '';
      if (!flying) {
        ghost.style.visibility = 'hidden';
        return;
      }
      const a = face.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      const e = ease(p);
      const x = a.left + (b.left - a.left) * e;
      const y = a.top + (b.top - a.top) * e;
      const w = a.width + (b.width - a.width) * e;
      ghost.style.width = `${b.width}px`;
      ghost.style.height = `${b.height}px`;
      ghost.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${w / b.width})`;
      ghost.style.visibility = 'visible';
    });
  };

  const scrollPad = () => parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  // Mendarat selesai tepat saat section Karya mencapai posisi tautan "#karya",
  // jadi lompat lewat tautan tidak pernah berhenti di tengah penerbangan.
  const land = ScrollTrigger.create({
    trigger: '#karya',
    start: () => pin.end,
    end: () => `top top+=${scrollPad()}`,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress),
    onLeave: () => render(1),
    onLeaveBack: () => render(0),
  });

  return () => {
    land.kill();
    render(0);
    ghosts.forEach((g) => g.remove());
    faces.forEach((f) => { f.style.visibility = ''; });
    targets.forEach((t) => { t.style.opacity = ''; });
    root.removeAttribute('data-landing');
  };
}

// Kartu bertumpuk (§5.3): kartu kedua naik menutupi, kartu pertama mengecil + meredup.
function workStack() {
  const cards = [...document.querySelectorAll('[data-work-card]')];
  if (cards.length < 2) return null;
  const [first, second] = cards;
  const top = () => parseFloat(getComputedStyle(second).top) || 0;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: second, start: 'top bottom', end: () => `top top+=${top()}`, scrub: true, invalidateOnRefresh: true },
  });
  tl.to(first, { scale: 0.94, ease: 'none' }, 0)
    .to(first.querySelector('.work-card__shade'), { opacity: 0.5, ease: 'none' }, 0);
  return null; // dibersihkan oleh matchMedia (revert)
}

// Proses (§5.8): section di-pin, 4 panel bergeser horizontal.
function processHorizontal() {
  const sec = document.querySelector('[data-process]');
  const track = sec?.querySelector('[data-process-track]');
  if (!sec || !track) return null;
  sec.classList.add('is-horizontal');
  const viewport = sec.querySelector('.process__viewport');
  const dist = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

  const tween = gsap.to(track, {
    x: () => -dist(),
    ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
  });
  const st = tween.scrollTrigger;

  ringsOnEnter({ trigger: track.querySelector('[data-scores]'), containerAnimation: tween, start: 'left 75%' });

  // Keyboard: fokus ke elemen di panel yang belum tampil → scroll ke posisi panel itu.
  const panels = [...track.querySelectorAll('[data-panel]')];
  const onFocus = (e) => {
    const panel = e.target.closest('[data-panel]');
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    if (r.left >= 0 && r.right <= innerWidth) return;
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const want = panels.indexOf(panel) === 0 ? 0 : Math.min(1, (panel.offsetLeft - padLeft) / (dist() || 1));
    window.scrollTo({ top: st.start + (st.end - st.start) * want, behavior: 'instant' });
    gsap.set(track, { x: -dist() * want }); // langsung, tanpa jeda scrub
  };
  sec.addEventListener('focusin', onFocus);
  return () => {
    sec.removeEventListener('focusin', onFocus);
    sec.classList.remove('is-horizontal');
  };
}

// Cincin skor (§5.9): dua setengah-cakram diputar, satu easing untuk keseluruhan isian.
function ringsOnEnter(stVars) {
  const list = stVars.trigger;
  if (!list) return;
  const rings = [...list.querySelectorAll('.ring')].map((ring) => {
    const style = ring.style;
    return {
      r: ring.querySelector('.ring__win--r .ring__fill'),
      l: ring.querySelector('.ring__win--l .ring__fill'),
      a1: parseFloat(style.getPropertyValue('--a1')) || 0,
      a2: parseFloat(style.getPropertyValue('--a2')) || 0,
    };
  });
  rings.forEach(({ r, l }) => gsap.set([r, l], { rotation: 0 }));
  ScrollTrigger.create({
    ...stVars,
    once: true,
    onEnter: () => rings.forEach(({ r, l, a1, a2 }, i) => {
      const total = a1 + a2;
      const o = { d: 0 };
      gsap.to(o, {
        d: total,
        duration: 1.2,
        delay: i * 0.08,
        ease: EASE,
        onStart: () => gsap.set([r, l], { willChange: 'transform' }),
        onUpdate: () => {
          gsap.set(r, { rotation: Math.min(o.d, 180) });
          gsap.set(l, { rotation: Math.max(o.d - 180, 0) });
        },
        onComplete: () => gsap.set([r, l], { clearProps: 'transform,willChange' }),
      });
    }),
  });
}

// ─────────────────────────────────────────────────────────────
// Lerp kecil bersama untuk tilt / lencana: berjalan hanya saat ada gerak, lalu berhenti.
function springLoop(step) {
  let raf = 0;
  let last = 0;
  const tick = (t) => {
    const dt = last ? Math.min(t - last, 64) : 16.7;
    last = t;
    const k = 1 - Math.pow(1 - 0.12, dt / 16.7);
    if (step(k)) raf = requestAnimationFrame(tick);
    else { raf = 0; last = 0; }
  };
  return {
    start() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); },
    stop() { cancelAnimationFrame(raf); raf = 0; last = 0; },
  };
}

// Kartu proyek: tilt ±6° + lencana "Lihat proyek" mengikuti kursor di dalam kartu (§5.3).
function workTilt() {
  const stack = document.querySelector('.work-stack');
  if (!stack) return null;
  stack.classList.add('has-badge');
  const MAX = 6;
  const offs = [...stack.querySelectorAll('[data-tilt]')].map((inner) => {
    const badge = inner.querySelector('.work-card__badge');
    const s = { rx: 0, ry: 0, trx: 0, try: 0, bx: 0, by: 0, tbx: 0, tby: 0, over: false };
    const loop = springLoop((k) => {
      const locked = document.documentElement.hasAttribute('data-landing');
      if (locked) { s.trx = 0; s.try = 0; }
      s.rx += (s.trx - s.rx) * k;
      s.ry += (s.try - s.ry) * k;
      s.bx += (s.tbx - s.bx) * k;
      s.by += (s.tby - s.by) * k;
      inner.style.transform = `perspective(1400px) rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg)`;
      badge.style.transform = `translate3d(${(s.bx - 56).toFixed(1)}px, ${(s.by - 56).toFixed(1)}px, 0)`;
      const moving = Math.abs(s.trx - s.rx) + Math.abs(s.try - s.ry) + Math.abs(s.tbx - s.bx) / 20 + Math.abs(s.tby - s.by) / 20 > 0.02;
      if (!moving && !s.over) {
        inner.style.transform = '';
        inner.style.willChange = '';
      }
      return moving || s.over;
    });
    const onMove = (e) => {
      const r = inner.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      s.try = (nx - 0.5) * 2 * MAX;
      s.trx = -(ny - 0.5) * 2 * MAX;
      s.tbx = e.clientX - r.left;
      s.tby = e.clientY - r.top;
      if (!s.over) { s.bx = s.tbx; s.by = s.tby; } // lencana mulai tepat di kursor
      s.over = true;
      inner.classList.add('is-pointer');
      inner.style.willChange = 'transform';
      loop.start();
    };
    const onLeave = () => {
      s.over = false;
      s.trx = 0;
      s.try = 0;
      inner.classList.remove('is-pointer');
      loop.start();
    };
    inner.addEventListener('pointermove', onMove, { passive: true });
    inner.addEventListener('pointerleave', onLeave);
    return () => {
      loop.stop();
      inner.removeEventListener('pointermove', onMove);
      inner.removeEventListener('pointerleave', onLeave);
      inner.classList.remove('is-pointer');
      inner.style.transform = '';
      inner.style.willChange = '';
    };
  });
  return () => { offs.forEach((fn) => fn()); stack.classList.remove('has-badge'); };
}

// Dek foto Tentang: miring ikut kursor (maks ±8°), hanya saat kursor di section.
function photoTilt() {
  const rig = document.querySelector('[data-photo-rig]');
  const area = document.querySelector('#tentang');
  if (!rig || !area) return null;
  const MAX = 8;
  const s = { rx: 0, ry: 0, trx: 0, try: 0 };
  const loop = springLoop((k) => {
    s.rx += (s.trx - s.rx) * k;
    s.ry += (s.try - s.ry) * k;
    rig.style.setProperty('--rx', `${s.rx.toFixed(3)}deg`);
    rig.style.setProperty('--ry', `${s.ry.toFixed(3)}deg`);
    const moving = Math.abs(s.trx - s.rx) + Math.abs(s.try - s.ry) > 0.02;
    if (!moving) rig.style.willChange = '';
    return moving;
  });
  const onMove = (e) => {
    const r = rig.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (innerHeight / 2)));
    s.try = nx * MAX;
    s.trx = -ny * MAX;
    rig.style.willChange = 'transform';
    loop.start();
  };
  const onLeave = () => { s.trx = 0; s.try = 0; loop.start(); };
  area.addEventListener('pointermove', onMove, { passive: true });
  area.addEventListener('pointerleave', onLeave);
  return () => {
    loop.stop();
    area.removeEventListener('pointermove', onMove);
    area.removeEventListener('pointerleave', onLeave);
    rig.style.removeProperty('--rx');
    rig.style.removeProperty('--ry');
    rig.style.willChange = '';
  };
}

// ─────────────────────────────────────────────────────────────
// Slider sebelum/sesudah (§5.5): mouse, sentuh, keyboard ←/→ Home/End.
function compareSlider() {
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
function swatches() {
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

if (document.body.classList.contains('beranda')) {
  gsap.registerPlugin(ScrollTrigger);
  init();
}
