(() => {
  document.documentElement.classList.add('js');
  const btn = document.getElementById('playbtn');
  const theme = document.getElementById('theme');
  const vo = document.getElementById('vo');
  if (!btn || !theme || !vo) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) btn.classList.remove('pulse');

  let on = false;
  const label = (t, a) => { btn.textContent = t; btn.setAttribute('aria-label', a); };

  function stopAll() {
    theme.pause(); theme.currentTime = 0; theme.volume = 0.7;
    vo.pause(); vo.currentTime = 0;
    on = false;
    btn.classList.remove('playing');
    label('PLAY', 'Play theme and narration');
  }

  function start() {
    theme.volume = 0.32;
    theme.currentTime = 0;
    vo.currentTime = 0;
    Promise.all([theme.play(), vo.play()]).then(() => {
  document.documentElement.classList.add('js');
      on = true;
      btn.classList.add('playing');
      btn.classList.remove('pulse');
      label('MUTE', 'Mute theme and narration');
    }).catch(() => stopAll());
  }

  btn.addEventListener('click', () => on ? stopAll() : start());
  vo.addEventListener('ended', () => { if (on) { theme.volume = 0.72; } });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.16 });
  document.querySelectorAll('.spread, .panel, .quotes blockquote, .story').forEach((el) => io.observe(el));
})();
