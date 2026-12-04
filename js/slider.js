/* Five-slide hero: 3 images + 2 videos. Videos play only while active; skipped on Save-Data / reduced motion. */
(function () {
  const hero = document.querySelector('.hero'); if (!hero) return;
  const slides = [...hero.querySelectorAll('.slide')], dots = [...hero.querySelectorAll('.dot')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lite = navigator.connection && navigator.connection.saveData;
  let i = 0, timer;
  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
      const on = k === i; s.classList.toggle('active', on);
      const v = s.querySelector('video');
      if (v) { if (on && !reduce && !lite) v.play().catch(()=>{}); else v.pause(); }
    });
    dots.forEach((d, k) => d.setAttribute('aria-current', k === i));
  }
  function auto() { clearInterval(timer); if (!reduce) timer = setInterval(() => go(i + 1), 7000); }
  hero.querySelector('.prev').onclick = () => { go(i - 1); auto(); };
  hero.querySelector('.next').onclick = () => { go(i + 1); auto(); };
  dots.forEach((d, k) => d.onclick = () => { go(k); auto(); });
  let x0 = null;
  hero.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) { go(i + (dx < 0 ? 1 : -1)); auto(); } x0 = null; });
  addEventListener('scroll', () => { if (!reduce && scrollY < innerHeight) slides.forEach(s => { const m = s.querySelector('.slide-media'); if (m) m.style.translate = `0 ${scrollY * .12}px`; }); }, { passive: true });
  go(0); auto();
})();
