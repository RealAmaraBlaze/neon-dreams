(() => {
  const stage = document.getElementById('top'), frame = document.getElementById('frame');
  const chrome = document.getElementById('chrome'), title = document.getElementById('title');
  const cue = document.getElementById('cue'), v = document.getElementById('hero');
  const pp = document.getElementById('pp'), mute = document.getElementById('mute');
  const bar = document.getElementById('bar'), time = document.getElementById('time');
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = t => t * t * (3 - 2 * t);
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  // Scroll progress 0..1 across the pinned hero's scroll distance
  let ticking = false;
  function update() {
    ticking = false;
    const dist = stage.offsetHeight - innerHeight;
    const s = clamp(scrollY / dist);
    const p = smooth(clamp(s / .6));            // frame shrink / reveal (first 60%)
    frame.style.setProperty('--p', p.toFixed(4));
    title.style.setProperty('--tp', clamp(s / .35).toFixed(4));
    cue.style.setProperty('--tp', clamp(s / .35).toFixed(4));
    const ui = clamp((s - .15) / .3);
    chrome.style.setProperty('--ui', ui.toFixed(3));
    chrome.classList.toggle('on', ui > .6);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();

  // Video controls
  const play = () => v.play().catch(() => {});
  play();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !v.dataset.paused) play(); });
  pp.addEventListener('click', () => {
    if (v.paused) { delete v.dataset.paused; play(); } else { v.dataset.paused = 1; v.pause(); }
  });
  v.addEventListener('play', () => { pp.textContent = '❚❚'; pp.setAttribute('aria-label', 'Pause video'); });
  v.addEventListener('pause', () => { pp.textContent = '▶'; pp.setAttribute('aria-label', 'Play video'); });
  mute.addEventListener('click', () => {
    v.muted = !v.muted; mute.textContent = v.muted ? '🔇' : '🔊';
    mute.setAttribute('aria-label', v.muted ? 'Unmute video' : 'Mute video');
    if (!v.muted) play();
  });
  v.addEventListener('timeupdate', () => {
    const d = v.duration || 15;
    bar.style.width = (v.currentTime / d * 100) + '%';
    time.textContent = fmt(v.currentTime) + ' / ' + fmt(d);
  });

  // Reveal cards
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .25 });
  document.querySelectorAll('.cards article').forEach(a => io.observe(a));
})();
