(function () {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.getElementById('accueil');
  const hdr = document.getElementById('hdr');
  if (!hero) return;
  const v = hero.querySelector('video');
  const mob = matchMedia('(max-width: 860px)');

  function charger() {
    if (reduce || !v) return;
    const src = mob.matches ? v.dataset.srcM : v.dataset.src;
    if (v.dataset.cur === src) return;
    v.dataset.cur = src; v.src = src; v.load();
    const p = v.play(); if (p) p.catch(() => {});
  }
  if (v) v.addEventListener('playing', () => hero.classList.add('is-playing'));
  charger();
  if (mob.addEventListener) mob.addEventListener('change', charger);
  if (v && !reduce && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); }).observe(hero);
  }

  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY, past = y > hero.offsetHeight - 80;
    hdr.classList.toggle('is-solid', y > 40);
    if (past && y > lastY + 2) hdr.classList.add('is-hidden');
    else if (y < lastY - 2 || !past) hdr.classList.remove('is-hidden');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const imgs = document.querySelectorAll('.an-bento .bento__i, .step__img');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-lit'); io.unobserve(e.target); } }), { threshold: .35 });
    imgs.forEach((i) => io.observe(i));
  } else imgs.forEach((i) => i.classList.add('is-lit'));

  if (!reduce && window.gsap) {
    gsap.fromTo(hero.querySelector('.an-hero__media'), { scale: 1.06, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform' });
    gsap.fromTo(hdr, { autoAlpha: 0 }, { autoAlpha: 1, duration: .8, delay: .6, ease: 'power2.out', clearProps: 'opacity,visibility' });
  }
})();
