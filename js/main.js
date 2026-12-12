/* ALEXPRESTATION — interactions v3.2 (Lucide, Lenis, GSAP ScrollTrigger, SplitType) */
const hasGSAP = typeof gsap !== 'undefined';
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, c = document) => c.querySelector(s);

if (window.lucide) lucide.createIcons();

/* ---------- Services pole filter & form pre-select ---------- */
document.querySelectorAll('.spole').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.spole').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  const pole = btn.dataset.pole;
  document.querySelectorAll('.scard').forEach(card => {
    card.classList.toggle('is-hidden', pole !== 'all' && card.dataset.pole !== pole);
  });
  if (hasGSAP && !reduce) {
    gsap.fromTo('.scard:not(.is-hidden)', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .65, stagger: .07, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
  }
}));

document.querySelectorAll('.scard__cta').forEach(link => link.addEventListener('click', () => {
  const select = $('#f-service');
  if (select && link.dataset.service) select.value = link.dataset.service;
}));

/* ---------- Réalisations filters + Lightbox ---------- */
const pgallery = $('#pgallery');
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  const f = btn.dataset.filter;
  let visibleCount = 0;
  document.querySelectorAll('.pg-item').forEach(it => {
    const show = f === 'all' || it.dataset.cat === f;
    it.classList.toggle('is-hidden', !show);
    if (show) visibleCount++;
  });
  if (pgallery) {
    pgallery.classList.toggle('is-filtered', f !== 'all');
    pgallery.dataset.count = String(visibleCount);
  }
  if (hasGSAP && !reduce) {
    gsap.fromTo('.pg-item:not(.is-hidden)', { opacity: 0, y: 24, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .6, stagger: .06, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
  }
}));

const lb = $('#lightbox'), lbImg = $('#lb-img');
let lbList = [], lbIdx = 0;
function openLightbox(clickedItem) {
  lbList = Array.from(document.querySelectorAll('.pg-item:not(.is-hidden) img'));
  const img = clickedItem.querySelector('img');
  lbIdx = Math.max(0, lbList.indexOf(img));
  if (!lbList.length || !lb) return;
  lbImg.src = lbList[lbIdx].src;
  lbImg.alt = lbList[lbIdx].alt;
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  if (!lb) return;
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
}
function stepLightbox(dir) {
  if (!lbList.length) return;
  lbIdx = (lbIdx + dir + lbList.length) % lbList.length;
  lbImg.src = lbList[lbIdx].src;
  lbImg.alt = lbList[lbIdx].alt;
}
document.querySelectorAll('.pg-item').forEach(it => {
  it.addEventListener('click', () => openLightbox(it));
  it.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(it); } });
});
if (lb) {
  $('#lb-close').addEventListener('click', closeLightbox);
  $('#lb-prev').addEventListener('click', e => { e.stopPropagation(); stepLightbox(-1); });
  $('#lb-next').addEventListener('click', e => { e.stopPropagation(); stepLightbox(1); });
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  window.addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

/* ---------- Floating Header / nav ---------- */
const header = $('#header'), burger = $('#burger'), nav = $('#nav');
burger.addEventListener('click', () => { burger.classList.toggle('is-open'); nav.classList.toggle('is-open'); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('is-open'); nav.classList.remove('is-open'); }));
let lastY = 0;
function onScroll(y) {
  header.classList.toggle('is-hidden', y > lastY && y > 320 && !nav.classList.contains('is-open'));
  lastY = y;
}

/* ---------- Form ---------- */
$('#contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target; let ok = true;
  form.querySelectorAll('[required]').forEach(f => {
    const valid = f.checkValidity() && f.value.trim() !== '';
    f.closest('.field').classList.toggle('is-invalid', !valid);
    if (!valid) ok = false;
  });
  const status = $('#form-status');
  if (!ok) { status.textContent = 'Merci de compléter correctement tous les champs.'; return; }
  status.textContent = 'Merci ! Votre demande a bien été envoyée. Nous revenons vers vous très vite.';
  form.reset();
});

/* ---------- Animations ---------- */
if (hasGSAP && !reduce) {
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ({ scroll }) => { ScrollTrigger.update(); onScroll(scroll); });
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.35 }); }
    }));
  } else window.addEventListener('scroll', () => onScroll(scrollY));

  document.fonts.ready.then(() => {
    document.querySelectorAll('.split').forEach(el => {
      const st = new SplitType(el, { types: 'lines, words' });
      const isHero = el.classList.contains('hero__title');
      gsap.from(st.words, {
        yPercent: 110, opacity: 0, rotate: 3, duration: 1.05, ease: 'expo.out', stagger: .028,
        delay: isHero ? .2 : 0,
        scrollTrigger: isHero ? null : { trigger: el, start: 'top 87%' },
      });
    });
    ScrollTrigger.refresh();
  });

  // Hero intro + collage
  gsap.from('.header__inner', { y: -24, opacity: 0, duration: .9, ease: 'expo.out', delay: .08 });
  gsap.from('.hero__eyebrow', { opacity: 0, x: -16, duration: .9, ease: 'expo.out' });
  gsap.from('.hero .reveal', { opacity: 0, y: 24, duration: 1.1, ease: 'expo.out', stagger: .12, delay: .5 });
  gsap.from('.hc', { opacity: 0, y: 36, scale: .92, duration: 1.1, ease: 'expo.out', stagger: .1, delay: .25 });
  gsap.from('.badge-rotate, .sparkle', { opacity: 0, scale: .6, duration: .9, ease: 'back.out(1.6)', stagger: .08, delay: .65 });

  // Generic reveals (outside hero)
  gsap.utils.toArray('.reveal').filter(el => !el.closest('.hero')).forEach(el => {
    gsap.from(el, { opacity: 0, y: 36, duration: 1.05, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  ScrollTrigger.batch('.eyebrow:not(.hero__eyebrow)', { start: 'top 90%', onEnter: b => gsap.from(b, { opacity: 0, y: 12, duration: .85, ease: 'expo.out' }) });

  // Parallax image & interactive engagement pillars
  gsap.to('.abento__main-img img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.abento__media', scrub: true } });
  document.querySelectorAll('.apillar').forEach(p => {
    ['mouseenter', 'click'].forEach(ev => p.addEventListener(ev, () => {
      document.querySelectorAll('.apillar').forEach(x => x.classList.remove('is-active'));
      p.classList.add('is-active');
    }));
  });

  // Counter
  document.querySelectorAll('.counter').forEach(c => {
    const o = { v: 0 };
    gsap.to(o, { v: +c.dataset.target, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 85%' }, onUpdate: () => c.textContent = Math.round(o.v) });
  });

  // Process line
  gsap.to('.steps__progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 78%', end: 'bottom 60%', scrub: true } });

  // Gallery stagger
  gsap.from('.pg-item', { opacity: 0, y: 44, scale: .96, duration: 1, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: '.pgallery', start: 'top 86%' } });

  // Active nav link
  document.querySelectorAll('main section[id]').forEach(sec => {
    ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: s => {
      if (!s.isActive) return;
      document.querySelectorAll('.nav__link').forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === `#${sec.id}`));
    }});
  });
} else {
  window.addEventListener('scroll', () => onScroll(scrollY));
}
