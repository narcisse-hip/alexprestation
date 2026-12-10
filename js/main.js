/* ALEXPRESTATION — interactions (Lucide, Lenis, GSAP ScrollTrigger, SplitType) */
const SERVICES = [
  { name: 'Électricité', img: 'hero_electric.jpg', title: 'Des installations électriques fiables et sécurisées.',
    desc: "Nous réalisons des travaux d'installation, de raccordement et de maintenance électrique pour les particuliers et les professionnels. Nous vous accompagnons dans la mise en place de solutions adaptées à vos bâtiments et à vos besoins énergétiques.",
    list: ['Installation électrique.', 'Câblage et raccordement.', 'Installation de tableaux électriques.', 'Maintenance et dépannage.', 'Rénovation des installations électriques.'], btn: 'Demander une intervention' },
  { name: 'Plomberie', img: 'plumbing_work.jpg', title: 'Des solutions de plomberie adaptées à vos installations.',
    desc: "Nous proposons des prestations de plomberie pour vos constructions, rénovations et aménagements. De l'installation des équipements sanitaires à la réparation des systèmes existants, nous veillons au bon fonctionnement de vos installations.",
    list: ['Installation de plomberie.', "Pose d'équipements sanitaires.", "Installation des réseaux d'eau.", 'Réparation des fuites.', 'Entretien et dépannage.'], btn: 'Demander une intervention' },
  { name: 'Forage', img: 'borehole_drilling.jpg', title: "Facilitez votre accès à l'eau grâce à nos solutions de forage.",
    desc: "Nous accompagnons les particuliers, les entreprises et les organisations dans leurs projets de forage. Nous proposons des solutions adaptées aux besoins d'approvisionnement en eau, en tenant compte des caractéristiques de chaque projet.",
    list: ['Travaux de forage.', "Projets d'accès à l'eau.", 'Installation des équipements de pompage.', "Solutions d'approvisionnement en eau.", 'Accompagnement des projets de forage.'], btn: 'Demander un devis' },
  { name: 'Vidéosurveillance', img: 'cctv_camera.jpg', title: 'Protégez vos espaces grâce à des solutions de surveillance performantes.',
    desc: 'La sécurité de vos biens et de vos installations est essentielle. Nous proposons des solutions de vidéosurveillance adaptées aux maisons, commerces, bureaux et sites professionnels afin de renforcer la surveillance de vos espaces.',
    list: ['Installation de caméras de surveillance.', 'Configuration des systèmes CCTV.', 'Installation de dispositifs de surveillance.', 'Paramétrage de la visualisation à distance, selon les équipements.', 'Maintenance des installations.'], btn: 'Sécuriser mon espace' },
  { name: 'Photographie', img: 'photo_studio.jpg', title: 'Capturez vos moments et valorisez votre image.',
    desc: "Nous proposons des prestations photographiques destinées aux particuliers, aux professionnels et aux organisateurs d'événements. Nous mettons notre créativité et notre savoir-faire au service de vos souvenirs et de votre communication visuelle.",
    list: ['Photographie événementielle.', 'Portraits et séances photo.', 'Photographie professionnelle.', 'Photographie de produits.', 'Reportages photographiques.'], btn: 'Réserver une prestation' },
  { name: 'Vidéographie', img: 'videographer_event.jpg', title: 'Donnez vie à vos idées à travers des productions vidéo de qualité.',
    desc: 'Nous réalisons des prestations de vidéographie pour immortaliser vos événements, présenter vos activités et valoriser vos projets. De la prise de vue au montage, nous vous accompagnons dans la création de contenus audiovisuels adaptés à vos objectifs.',
    list: ["Couverture vidéo d'événements.", 'Vidéos institutionnelles.', 'Vidéos promotionnelles.', 'Captation et réalisation vidéo.', 'Montage et postproduction.'], btn: 'Réaliser mon projet vidéo' },
];

const hasGSAP = typeof gsap !== 'undefined';
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const icons = () => window.lucide && lucide.createIcons();

/* ---------- Services panel ---------- */
const $ = (s, c = document) => c.querySelector(s);
const panel = { img: $('#sp-img'), tag: $('#sp-tag'), title: $('#sp-title'), desc: $('#sp-desc'), list: $('#sp-list'), btn: $('#sp-btn') };
function renderService(i) {
  const s = SERVICES[i];
  panel.img.src = `assets/img/${s.img}`; panel.img.alt = s.name;
  panel.tag.textContent = `Service 0${i + 1} — ${s.name}`;
  panel.title.textContent = s.title;
  panel.desc.textContent = s.desc;
  panel.list.innerHTML = s.list.map(l => `<li><i data-lucide="check"></i>${l}</li>`).join('');
  panel.btn.innerHTML = `${s.btn} <i data-lucide="arrow-up-right"></i>`;
  panel.btn.dataset.service = s.name;
  icons();
}
renderService(0);
document.querySelectorAll('.stab').forEach(tab => tab.addEventListener('click', () => {
  if (tab.classList.contains('is-active')) return;
  document.querySelectorAll('.stab').forEach(t => t.classList.remove('is-active'));
  tab.classList.add('is-active');
  const i = +tab.dataset.service;
  if (hasGSAP && !reduce) {
    gsap.to('.spanel__body > *, .spanel__media img', { opacity: 0, y: 10, duration: .25, stagger: .02, onComplete: () => {
      renderService(i);
      gsap.fromTo('.spanel__media img', { opacity: 0, scale: 1.08 }, { opacity: 1, y: 0, scale: 1, duration: .9, ease: 'expo.out' });
      gsap.fromTo('.spanel__body > *, .spanel__list li', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .6, stagger: .04, ease: 'expo.out' });
    }});
  } else renderService(i);
}));
// Pre-select service in form from CTA
panel.btn.addEventListener('click', () => { $('#f-service').value = panel.btn.dataset.service; });

icons();

/* ---------- Portfolio filters ---------- */
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  const f = btn.dataset.filter;
  const items = document.querySelectorAll('.pitem');
  items.forEach(it => it.classList.toggle('is-hidden', f !== 'all' && it.dataset.cat !== f));
  if (hasGSAP) gsap.fromTo('.pitem:not(.is-hidden)', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .7, stagger: .06, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
}));

/* ---------- Header / nav ---------- */
const header = $('#header'), burger = $('#burger'), nav = $('#nav');
burger.addEventListener('click', () => { burger.classList.toggle('is-open'); nav.classList.toggle('is-open'); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('is-open'); nav.classList.remove('is-open'); }));
let lastY = 0;
function onScroll(y) {
  header.classList.toggle('is-hidden', y > lastY && y > 300 && !nav.classList.contains('is-open'));
  lastY = y;
}

/* ---------- Cursor glow ---------- */
const glow = $('.cursor-glow');
window.addEventListener('pointermove', e => {
  if (hasGSAP) gsap.to(glow, { x: e.clientX, y: e.clientY, duration: 1.2, ease: 'power3.out' });
});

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

  // Smooth scroll
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ({ scroll }) => { ScrollTrigger.update(); onScroll(scroll); });
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -20, duration: 1.4 }); }
    }));
  } else window.addEventListener('scroll', () => onScroll(scrollY));

  // Title split animations
  document.fonts.ready.then(() => {
    document.querySelectorAll('.split').forEach(el => {
      const st = new SplitType(el, { types: 'lines, words' });
      const isHero = el.classList.contains('hero__title');
      gsap.from(st.words, {
        yPercent: 110, opacity: 0, rotate: 4, duration: 1.1, ease: 'expo.out', stagger: .035,
        delay: isHero ? .25 : 0,
        scrollTrigger: isHero ? null : { trigger: el, start: 'top 85%' },
      });
    });
    ScrollTrigger.refresh();
  });

  // Hero intro
  gsap.from('.hero__eyebrow', { opacity: 0, x: -20, duration: 1, ease: 'expo.out' });
  gsap.from('.hero .reveal', { opacity: 0, y: 30, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .8 });
  gsap.from('.header__inner', { y: -30, opacity: 0, duration: 1, ease: 'expo.out', delay: .1 });
  gsap.from('.hero__bg img', { scale: 1.15, duration: 2.4, ease: 'expo.out' });
  gsap.to('.hero__bg img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Generic reveals (outside hero)
  gsap.utils.toArray('.reveal').filter(el => !el.closest('.hero')).forEach(el => {
    gsap.from(el, { opacity: 0, y: 40, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  ScrollTrigger.batch('.eyebrow:not(.hero__eyebrow)', { start: 'top 90%', onEnter: b => gsap.from(b, { opacity: 0, x: -16, duration: .9, ease: 'expo.out' }) });

  // Parallax images
  gsap.to('.about__visual img', { yPercent: -15, ease: 'none', scrollTrigger: { trigger: '.about__visual', scrub: true } });
  gsap.fromTo('.cta__img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cta__box', scrub: true } });

  // Counter
  document.querySelectorAll('.counter').forEach(c => {
    const o = { v: 0 };
    gsap.to(o, { v: +c.dataset.target, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 85%' }, onUpdate: () => c.textContent = Math.round(o.v) });
  });

  // Process line
  gsap.to('.steps__progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 60%', scrub: true } });

  // Portfolio stagger
  gsap.from('.pitem', { opacity: 0, y: 60, scale: .96, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.pgrid', start: 'top 85%' } });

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
