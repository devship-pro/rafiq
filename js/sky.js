// Night-sky canvas: small scattered stars with a slow twinkle. Pauses when hidden; still under reduced motion.
let cv, ctx, stars = [], raf = 0, mode = 'calm', enabled = true, last = 0;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

function build() {
  const dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = Math.round((innerWidth * innerHeight) / 9000);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  stars = Array.from({ length: Math.min(260, n) }, () => {
    const big = rnd() > 0.93;
    return {
      x: rnd() * innerWidth, y: rnd() * innerHeight * (rnd() > 0.3 ? 0.75 : 1),
      r: big ? 0.9 + rnd() * 0.8 : 0.25 + rnd() * 0.7,
      a: 0.25 + rnd() * 0.6, p: rnd() * Math.PI * 2, s: 0.25 + rnd() * 0.9,
      tint: rnd() > 0.85 ? (rnd() > 0.5 ? '232,207,156' : '170,220,255') : '255,255,255', big,
    };
  });
}

function draw(t) {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  if (!enabled) return;
  const still = mode === 'none' || reduce.matches;
  const amp = mode === 'full' ? 0.55 : 0.35;
  for (const s of stars) {
    const tw = still ? 1 : 1 - amp + amp * (0.5 + 0.5 * Math.sin(t / 1000 * s.s + s.p));
    ctx.globalAlpha = s.a * tw;
    ctx.fillStyle = `rgb(${s.tint})`;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    if (s.big) {
      ctx.globalAlpha = s.a * tw * 0.18;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function loop(t) {
  raf = 0;
  if (document.hidden || !enabled) return;
  if (t - last > 66) { draw(t); last = t; } // ~15 fps is plenty for a slow twinkle
  if (mode !== 'none' && !reduce.matches) raf = requestAnimationFrame(loop);
}
const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

export function startSky() {
  cv = document.getElementById('sky');
  ctx = cv.getContext('2d');
  build(); draw(0); kick();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); draw(performance.now()); }, 200); });
  document.addEventListener('visibilitychange', kick);
  reduce.addEventListener?.('change', () => { draw(performance.now()); kick(); });
}
export function applySky(st) {
  mode = st.motion; enabled = st.stars && document.documentElement.dataset.theme === 'night';
  if (ctx) { draw(performance.now()); kick(); }
}
