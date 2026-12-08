// Hero "Dek karya 3D" (DESIGN.md §7): fase 1 (masuk) dan fase 2 (ikut kursor).
// Fase 3 (scroll + pin + mendarat) ada di home.js. Hanya transform & opacity; will-change hanya selama animasi.
import { gsap } from 'gsap';

const root = document.documentElement;
const hero = document.querySelector('[data-hero]');
const deck = hero?.querySelector('[data-deck]');
const rig = deck?.querySelector('[data-deck-rig]');
const title = hero?.querySelector('.hero__title');
const faces = deck ? [...deck.querySelectorAll('.deck__face')] : [];

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
// "Desktop, pointer halus": dek ikut kursor dan masuk dari kedalaman.
const desktop = matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');

// ── Fase 1: masuk ──────────────────────────────────────────────
async function enter() {
  if (!root.classList.contains('deck-pre')) return; // reduced-motion / pengaman sudah lewat
  // Tunggu Anybody (sudah di-preload) supaya animasi lebar huruf terlihat; maks 1,2 detik.
  await Promise.race([
    document.fonts.load('820 100px Anybody'),
    new Promise((r) => setTimeout(r, 1200)),
  ]).catch(() => {});

  const deep = desktop.matches;
  const target = (el) => Number(getComputedStyle(el.parentElement).getPropertyValue('--o')) || 1;
  // Kartu belakang dulu, kartu depan terakhir.
  const order = [...faces].reverse();

  deck.classList.add('is-entering');
  gsap.set(order, { willChange: 'transform, opacity' });
  // Ambil alih keadaan awal dari CSS (.deck-pre) ke inline, lalu lepas kelasnya.
  gsap.set(order, deep
    ? { z: (i) => (i === order.length - 1 ? -420 : -700), y: 0, opacity: (i) => (i === order.length - 1 ? 1 : 0) }
    : { y: (i) => (i === order.length - 1 ? 16 : 32), opacity: (i) => (i === order.length - 1 ? 1 : 0) });
  gsap.set(title, { '--wdth': 150 });
  root.classList.remove('deck-pre');

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete() {
      gsap.set(order, { clearProps: 'transform,opacity,willChange' });
      gsap.set(title, { clearProps: '--wdth' });
      deck.classList.remove('is-entering');
    },
  });
  tl.to(title, { '--wdth': 72, duration: 1.4, ease: 'power3.inOut' }, 0);
  tl.to(order, {
    z: 0,
    y: 0,
    opacity: (i, el) => target(el),
    duration: deep ? 1.1 : 0.7,
    stagger: deep ? 0.12 : 0.08,
  }, 0.1);
}

// ── Fase 2: ikut kursor (rAF + lerp) ───────────────────────────
function follow() {
  const REST = { ry: -20, rx: 10 };
  const AMP = { ry: 14, rx: 8 };
  const cur = { ...REST };
  const tgt = { ...REST };
  let raf = 0;
  let last = 0;
  let visible = true;

  const apply = () => {
    // Variabel, bukan transform langsung: fase 3 mengalikannya dengan --flat (DESIGN §7.2).
    rig.style.setProperty('--ry', `${cur.ry.toFixed(3)}deg`);
    rig.style.setProperty('--rx', `${cur.rx.toFixed(3)}deg`);
  };
  const tick = (t) => {
    const dt = last ? Math.min(t - last, 64) : 16.7;
    last = t;
    const k = 1 - Math.pow(1 - 0.08, dt / 16.7); // lerp tidak tergantung frame rate
    cur.ry += (tgt.ry - cur.ry) * k;
    cur.rx += (tgt.rx - cur.rx) * k;
    apply();
    if (Math.abs(tgt.ry - cur.ry) < 0.01 && Math.abs(tgt.rx - cur.rx) < 0.01) {
      stop(); // diam: lepas loop dan will-change
      return;
    }
    raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (raf || !visible || document.hidden) return;
    rig.style.willChange = 'transform';
    last = 0;
    raf = requestAnimationFrame(tick);
  };
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    rig.style.willChange = '';
  }

  // Ukuran hero dibaca sekali (dan saat resize), bukan di tiap pointermove (hindari forced reflow).
  let heroTop = 0;
  let heroH = 1;
  const measure = () => {
    heroTop = hero.getBoundingClientRect().top + scrollY;
    heroH = hero.offsetHeight || 1;
  };
  const onMove = (e) => {
    const nx = (e.clientX / innerWidth) * 2 - 1; // −1 … 1
    const ny = ((e.pageY - heroTop) / heroH) * 2 - 1;
    tgt.ry = REST.ry + AMP.ry * Math.max(-1, Math.min(1, nx));
    tgt.rx = REST.rx - AMP.rx * Math.max(-1, Math.min(1, ny));
    start();
  };
  const onLeave = () => {
    tgt.ry = REST.ry;
    tgt.rx = REST.rx;
    start();
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });

  const on = () => {
    measure();
    addEventListener('resize', measure, { passive: true });
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    io.observe(hero);
  };
  const off = () => {
    removeEventListener('resize', measure);
    hero.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('visibilitychange', onVisibility);
    io.disconnect();
    stop();
    Object.assign(cur, REST);
    Object.assign(tgt, REST);
    rig.style.removeProperty('--ry'); // kembali ke pose dasar dari CSS
    rig.style.removeProperty('--rx');
  };
  function onVisibility() {
    if (document.hidden) stop();
    else start();
  }

  const sync = () => (desktop.matches && !reduce.matches ? on() : off());
  desktop.addEventListener('change', () => { off(); sync(); });
  reduce.addEventListener('change', () => { off(); sync(); });
  sync();
}

if (hero && deck && rig && title) {
  enter();
  follow();
}
