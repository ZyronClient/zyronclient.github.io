// download / contact links (set at the bottom of index.html).
// On GitHub Pages (<user>.github.io/<repo>) the button finds the installer in that repo's latest release by itself.
let dl = DOWNLOAD_URL;
if (!dl && location.hostname.endsWith('.github.io')) {
  const user = location.hostname.split('.')[0], repo = location.pathname.split('/').filter(Boolean)[0] || location.hostname;
  dl = `https://github.com/${user}/${repo}/releases/latest/download/Zyron-Launcher-Setup.exe`;
}
document.querySelectorAll('.js-download').forEach(a => { if (dl) a.href = dl; });
document.querySelectorAll('.js-contact').forEach(a => { if (CONTACT_URL) { a.href = CONTACT_URL; a.target = '_blank'; a.rel = 'noopener'; } else a.style.display = 'none'; });
document.querySelectorAll('.js-nodl').forEach(p => { if (dl) p.remove(); });

// sections fade in while scrolling
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.card, .step, details').forEach(el => { el.classList.add('reveal'); io.observe(el); });

// soft snow, like in the client
const cv = document.getElementById('snow'), cx = cv.getContext('2d');
let flakes = [];
function size() {
  cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
  const n = Math.min(90, Math.round(innerWidth / 16));
  flakes = Array.from({ length: n }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: (Math.random() * 1.6 + .4) * devicePixelRatio, s: Math.random() * .5 + .2, w: Math.random() * 6.28 }));
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height);
  for (const f of flakes) {
    f.y += f.s * devicePixelRatio; f.w += .01; f.x += Math.sin(f.w) * .3;
    if (f.y > cv.height) { f.y = -5; f.x = Math.random() * cv.width; }
    cx.globalAlpha = .25 + f.r / (4 * devicePixelRatio); cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.28); cx.fillStyle = '#dfe6f5'; cx.fill();
  }
  requestAnimationFrame(tick);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { size(); addEventListener('resize', size); tick(); }
