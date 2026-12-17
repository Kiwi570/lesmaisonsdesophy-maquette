/* Effets propres aux Maisons de Sophy. Le socle gère l'ouverture, le voile, l'en-tête, les boucles et la bibliothèque d'effets.
   Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, etat, versObjet, suivre, lacher } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Le moment : Derrière l'annonce ----------
   Six feuillets sous l'annonce de la Villa U Dolce. Au défilement, la feuille du dessus se décolle et part en haut à gauche ;
   à la septième étape, l'annonce revient se poser sur la pile. Paliers : 35 % de mouvement, 65 % d'arrêt. */
function derriere() {
  const s = $('.derriere');
  if (!s) return;
  /* Les photos des feuillets se chargent tout de suite : cachées sous la pile, elles ne seraient jamais « proches de l'écran ». */
  $$('img', s).forEach((i) => { i.loading = 'eager'; });
  if (!gsap || !ST()) return;
  const feuilles = $$('.feuillet', s);
  const annonce = feuilles[0];
  const compteur = $('[data-compteur-etape]', s);
  const depart = (i) => ({ x: 0, y: 0, xPercent: 0, yPercent: 0, rotation: [0, -1.4, 1.2, -0.8, 1.6, -1.8, 0.9][i] || 0 });
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
  feuilles.forEach((f, i) => tl.set(f, { ...depart(i), visibility: 'visible' }, 0));
  const MORT = 0.3, PAS = 1, MOUV = 0.35;
  const etats = [];
  /* Décollement des six premières feuilles (annonce, puis feuillets 1 à 5). */
  for (let k = 0; k < 6; k++) {
    const t = MORT + k * PAS;
    const sens = k % 2 ? 1 : -1;
    tl.fromTo(feuilles[k], { ...depart(k) }, { xPercent: -118, yPercent: -16 + sens * 6, rotation: -16 + sens * 4, duration: MOUV, ease: 'power2.in', immediateRender: false }, t);
    tl.set(feuilles[k], { visibility: 'hidden' }, t + MOUV);
    etats.push(t + MOUV / 2);
  }
  /* L'annonce revient se poser sur la pile. */
  const t7 = MORT + 6 * PAS;
  tl.set(annonce, { visibility: 'visible' }, t7);
  tl.fromTo(annonce, { xPercent: -118, yPercent: -22, rotation: -20 }, { xPercent: 0, yPercent: 0, rotation: -2.4, duration: MOUV, ease: 'power3.out', immediateRender: false }, t7);
  etats.push(t7 + MOUV / 2);
  tl.to({}, { duration: 1 - MOUV }, t7 + MOUV);
  /* Le tampon « Fait » se pose sur chaque feuillet juste avant qu'il parte ; « Prête à louer » sur l'annonce revenue. */
  feuilles.slice(1).forEach((f, j) => {
    const tp = $('.f-tampon', f);
    if (!tp) return;
    const quand = j < 5 ? MORT + (j + 1) * PAS - 0.26 : t7 - 0.26;
    tl.fromTo(tp, { opacity: 0, scale: 1.6, rotation: -14 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.12, ease: 'back.out(2)', immediateRender: false }, quand);
  });
  const pret = $('.annonce-tampon', s);
  if (pret) tl.fromTo(pret, { opacity: 0, scale: 1.5, rotation: 12 }, { opacity: 1, scale: 1, rotation: 6, duration: 0.14, ease: 'back.out(2)', immediateRender: false }, t7 + MOUV + 0.05);
  /* Profondeur : la clé du fond avance moins vite que les feuillets. */
  const cle = $('.derriere-cle', s);
  if (cle) { gsap.set(cle, { yPercent: -50 }); tl.fromTo(cle, { y: 50, rotation: -26 }, { y: -50, rotation: -14, duration: tl.duration(), ease: 'none' }, 0); }
  /* Le curseur de l'annonce en ligne vise le bouton « Demander mes dates », où qu'il soit. */
  const viser = () => {
    const sc = $('.f4-scene', s), bt = $('.f4-bouton', s);
    if (!sc || !bt) return;
    const a = sc.getBoundingClientRect(), b = bt.getBoundingClientRect();
    if (!a.width || !b.width) return;
    sc.style.setProperty('--cx', `${((b.left + b.width * 0.55 - a.left) / a.width) * 100}%`);
    sc.style.setProperty('--cy', `${((b.top + b.height * 0.45 - a.top) / a.height) * 100}%`);
  };
  let courant = -1;
  const poser = (temps) => {
    let e = 0;
    etats.forEach((m, i) => { if (temps >= m) e = i + 1; });
    if (e === courant) return;
    courant = e;
    if (e === 4) viser();
    s.dataset.etat = String(e);
    if (compteur && e >= 1 && e <= 6) compteur.textContent = String(e);
  };
  tl.eventCallback('onUpdate', () => poser(tl.time()));
  ST().create({ trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.5, animation: tl, onRefresh: () => poser(tl.time()) });
  poser(0);
  /* Vie à la souris : la pile s'incline doucement vers le pointeur, et se redresse quand il quitte la scène. */
  const pile = $('.feuillets', s);
  if (pile && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pile.setAttribute('data-souris', '');
    gsap.set(pile, { transformPerspective: 1400 });
    const rx = gsap.quickTo(pile, 'rotationX', { duration: 0.8, ease: 'power3.out' });
    const ry = gsap.quickTo(pile, 'rotationY', { duration: 0.8, ease: 'power3.out' });
    s.addEventListener('pointermove', (ev) => {
      if (ev.pointerType !== 'mouse') return;
      const r = pile.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, (ev.clientX - (r.left + r.width / 2)) / (innerWidth / 2)));
      const ny = Math.max(-1, Math.min(1, (ev.clientY - (r.top + r.height / 2)) / (innerHeight / 2)));
      rx(-ny * 4); ry(nx * 5);
    });
    s.addEventListener('pointerleave', () => { rx(0); ry(0); });
  }
}

/* ---------- Petites animations propres au métier ---------- */
/* Horloge d'arrivée : l'arc de 16 h à 20 h se trace, l'aiguille va de 16 h à 20 h. */
function horloge() {
  const f = $('.horloge');
  if (!f || !gsap || !ST()) return;
  const arc = $('.horloge-arc', f), aig = $('.horloge-aiguille', f);
  gsap.set(arc, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(aig, { rotation: 120, transformOrigin: '100px 100px', svgOrigin: '100 100' });
  const tl = gsap.timeline({ paused: true }).to(arc, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0).to(aig, { rotation: 240, duration: 1.4, ease: 'power2.inOut' }, 0);
  let fait = false;
  ST().create({ trigger: f.closest('section'), start: 'top 65%', onEnter: () => { if (!fait) { fait = true; tl.play(); } }, onRefresh: (self) => { if (self.progress > 0 && !fait) { fait = true; tl.progress(1); } } });
}
/* Porte entrouverte : la photo de l'appel final s'ouvre en deux battants au défilement. */
function porte() {
  const p = $('.appel-porte');
  if (!p || !gsap || !ST()) return;
  gsap.fromTo(p, { '--ouv': 0 }, { '--ouv': 1, ease: 'none', scrollTrigger: { trigger: p.closest('section'), start: 'top 85%', end: 'top 20%', scrub: 0.4 } });
}
/* Guillemets qui se posent sur les témoignages, une fois la liste à l'écran. */
function guillemets() {
  const l = $('.temoins-liste');
  if (!l || !ST()) return;
  let fait = false;
  ST().create({ trigger: l.closest('section'), start: 'top 70%', onEnter: () => { if (!fait) { fait = true; l.classList.add('guillemets-poses'); } }, onRefresh: (self) => { if (self.progress > 0) l.classList.add('guillemets-poses'); } });
}
/* Premier écran : la photo respire lentement, et la lumière glisse sur l'eau. */
function respire() {
  const img = $('.ouv-media img');
  if (!img) return;
  /* Vie à la souris : la photo glisse un peu à l'opposé du pointeur, comme une fenêtre ; elle se pose quand il s'arrête. */
  const cible = { x: 0, y: 0 }, pos = { x: 0, y: 0 };
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    img.setAttribute('data-souris', '');
    const ouv = img.closest('section');
    ouv?.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; cible.x = (e.clientX / innerWidth - 0.5) * 2; cible.y = (e.clientY / innerHeight - 0.5) * 2; });
    ouv?.addEventListener('pointerleave', () => { cible.x = 0; cible.y = 0; });
  }
  boucle(img, (dt, t) => {
    const k = 1 - Math.exp(-dt * 3);
    pos.x += (cible.x - pos.x) * k; pos.y += (cible.y - pos.y) * k;
    img.style.transform = `scale(${1.08 + Math.sin(t * 0.55) * 0.05}) translate3d(${Math.sin(t * 0.37) * 1.4 - pos.x * 1.6}%, ${Math.cos(t * 0.29) * 1 - pos.y * 1.2}%, 0)`;
  });
}


/* ---------- Rangées à faire glisser (téléphone) ----------
   Au-delà de trois cartes de même forme, la liste défile de côté sur téléphone (CSS). Quand elle défile vraiment, elle devient
   atteignable au clavier (tabindex, rôle et nom), et des points disent où l'on en est. Sinon, rien de tout cela. */
function rangees() {
  $$('[data-rangee]').forEach((r) => {
    const defile = r.scrollWidth > r.clientWidth + 4 && getComputedStyle(r).overflowX !== 'visible';
    let pts = r.nextElementSibling?.classList.contains('rangee-points') ? r.nextElementSibling : null;
    if (!defile) {
      r.removeAttribute('tabindex'); r.removeAttribute('aria-label');
      if (pts) pts.hidden = true;
      return;
    }
    r.tabIndex = 0; r.setAttribute('aria-label', r.dataset.rangeeLabel || '');
    const items = [...r.children].filter((li) => !li.hidden);
    if (!pts) { pts = document.createElement('div'); pts.className = 'rangee-points'; pts.setAttribute('aria-hidden', 'true'); r.after(pts); }
    pts.hidden = false;
    if (pts.childElementCount !== items.length) pts.innerHTML = items.map(() => '<i></i>').join('');
    const marquer = () => {
      const pas = items[1] ? items[1].offsetLeft - items[0].offsetLeft : r.clientWidth;
      const k = Math.min(items.length - 1, Math.round(r.scrollLeft / Math.max(1, pas)));
      [...pts.children].forEach((p, i) => p.classList.toggle('actif', i === k));
    };
    if (!r.dataset.rangeePret) {
      r.dataset.rangeePret = '1';
      let raf = 0;
      r.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; marquer(); }); }, { passive: true });
    }
    marquer();
  });
}

/* ---------- Les maisons : filtres gardés dans l'adresse, compteur, fiches en volet ---------- */
function filtres() {
  const f = $('[data-filtres]');
  if (!f) return;
  const cartes = $$('.carte-maison');
  const compte = $('[data-compte]'), mot = $('[data-compte-mot]'), vide = $('[data-vide]');
  const motUn = document.documentElement.lang === 'fr' ? 'maison' : 'house', motPl = document.documentElement.lang === 'fr' ? 'maisons' : 'houses';
  const st = { destination: 'tout', personnes: 0, piscine: false, cheminee: false };
  const q = new URLSearchParams(location.search);
  if (['mer', 'montagne', 'ailleurs'].includes(q.get('destination'))) st.destination = q.get('destination');
  if (+q.get('personnes')) st.personnes = +q.get('personnes');
  st.piscine = q.get('piscine') === '1'; st.cheminee = q.get('cheminee') === '1';
  const passe = (li, sauf) => (sauf === 'destination' || st.destination === 'tout' || li.dataset.dest === st.destination)
    && (!st.personnes || (li.dataset.personnes && +li.dataset.personnes >= st.personnes))
    && (!st.piscine || li.dataset.piscine === '1') && (!st.cheminee || li.dataset.cheminee === '1');
  let affiche = cartes.length;
  const compter = (cible) => {
    if (!gsap || !compte) { if (compte) compte.textContent = cible; return; }
    const o = { n: +compte.textContent || 0 };
    gsap.to(o, { n: cible, duration: 0.5, ease: 'power2.out', onUpdate: () => { compte.textContent = Math.round(o.n); } });
  };
  const appliquer = (premier) => {
    let n = 0;
    cartes.forEach((li) => { const ok = passe(li); li.hidden = !ok; if (ok) n++; });
    $$('[data-groupe]').forEach((g) => {
      const k = $$('.carte-maison', g).filter((li) => !li.hidden).length;
      g.hidden = k === 0;
      const b = $('[data-groupe-compte]', g);
      if (b) b.textContent = String(k);
      const r = $('[data-rangee]', g);
      if (r && !premier) r.scrollLeft = 0;
    });
    rangees();
    $$('button[data-destination]', f).forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.destination === st.destination));
      const k = b.dataset.destination === 'tout' ? cartes.filter((li) => passe(li, 'destination')).length : cartes.filter((li) => li.dataset.dest === b.dataset.destination && passe(li, 'destination')).length;
      b.setAttribute('aria-disabled', String(k === 0));
    });
    $$('button[data-option]', f).forEach((b) => b.setAttribute('aria-pressed', String(st[b.dataset.option])));
    $('[data-personnes]', f).value = String(st.personnes);
    if (mot) mot.textContent = n > 1 ? motPl : motUn;
    if (premier) { if (compte) compte.textContent = n; } else compter(n);
    if (vide) vide.hidden = n > 0;
    affiche = n;
    const u = new URLSearchParams();
    if (st.destination !== 'tout') u.set('destination', st.destination);
    if (st.personnes) u.set('personnes', st.personnes);
    if (st.piscine) u.set('piscine', '1');
    if (st.cheminee) u.set('cheminee', '1');
    history.replaceState(history.state, '', location.pathname + (u.toString() ? `?${u}` : '') + location.hash);
    if (!premier && gsap) gsap.fromTo($$('.carte-maison:not([hidden])'), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.03, clearProps: 'opacity' });
    if (!premier && ST()) setTimeout(() => ST().refresh(), 60);
  };
  f.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.destination) st.destination = b.dataset.destination;
    else if (b.dataset.option) st[b.dataset.option] = !st[b.dataset.option];
    appliquer(false);
  });
  $('[data-personnes]', f).addEventListener('change', (e) => { st.personnes = +e.target.value; appliquer(false); });
  $('[data-effacer]')?.addEventListener('click', () => { Object.assign(st, { destination: 'tout', personnes: 0, piscine: false, cheminee: false }); appliquer(false); });
  appliquer(true);
  /* Compteur : de 0 au nombre de maisons quand la barre de filtres arrive à l'écran. */
  if (ST() && compte) {
    let fait = false;
    ST().create({ trigger: f.closest('section'), start: 'top 80%', onEnter: () => { if (fait) return; fait = true; compte.textContent = '0'; compter(affiche); }, onRefresh: (self) => { if (self.progress > 0) fait = true; } });
  }
}

function fichesVolet() {
  const vol = $('.fiches');
  if (!vol) return;
  const fiches = $$('.fiche', vol);
  const ids = fiches.map((x) => x.id);
  const voile = document.createElement('div');
  voile.className = 'voile-fiche'; voile.setAttribute('aria-hidden', 'true');
  document.body.appendChild(voile);
  vol.setAttribute('role', 'dialog'); vol.setAttribute('aria-modal', 'true');
  let courant = null, retour = null;
  const visibles = () => ids.filter((id) => { const li = $(`.carte-maison [data-ouvre-fiche="${id}"]`)?.closest('li'); return li && !li.hidden; });
  const ouvrir = (id, { sansAnim = false } = {}) => {
    const fiche = document.getElementById(id);
    if (!fiche || !fiche.classList.contains('fiche')) return;
    fiches.forEach((x) => x.classList.toggle('active', x === fiche));
    vol.setAttribute('aria-labelledby', `t-${id}`);
    if (!courant) { retour = document.activeElement; if (sansAnim) { vol.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { vol.style.transition = ''; })); } }
    document.documentElement.classList.add('fiche-ouverte');
    suivre(vol);
    courant = id;
    vol.scrollTop = 0;
    if (location.hash !== `#${id}`) history.replaceState(history.state, '', `${location.pathname}${location.search}#${id}`);
    setTimeout(() => $('[data-fiche-fermer]', vol)?.focus({ preventScroll: true }), sansAnim ? 0 : 80);
  };
  const fermer = () => {
    if (!courant) return;
    document.documentElement.classList.remove('fiche-ouverte');
    lacher(vol);
    courant = null;
    history.replaceState(history.state, '', location.pathname + location.search);
    if (retour && retour.focus) retour.focus({ preventScroll: true });
  };
  const voisine = (d) => { const l = visibles().length ? visibles() : ids; const i = l.indexOf(courant); ouvrir(l[(i + d + l.length) % l.length]); };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-ouvre-fiche]');
    if (a) { e.preventDefault(); e.stopPropagation(); ouvrir(a.dataset.ouvreFiche); }
  }, true);
  $('[data-fiche-fermer]', vol).addEventListener('click', fermer);
  $('[data-fiche-prec]', vol).addEventListener('click', () => voisine(-1));
  $('[data-fiche-suiv]', vol).addEventListener('click', () => voisine(1));
  voile.addEventListener('click', fermer);
  document.addEventListener('keydown', (e) => {
    if (!courant) return;
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    if (e.key === 'Tab') {
      const focus = $$('a[href], button:not([disabled]), select, input', vol).filter((x) => x.offsetParent !== null);
      if (!focus.length) return;
      const premier = focus[0], dernier = focus[focus.length - 1];
      if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
      else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
    }
  });
  const id = decodeURIComponent(location.hash.slice(1));
  if (ids.includes(id)) ouvrir(id, { sansAnim: true });
  window.addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)); if (ids.includes(h)) ouvrir(h); });
}

/* Ouverture de la page des maisons : les trois photos se distribuent en éventail. */
function eventail(direct) {
  const e = $('.m-eventail');
  if (e) { if (direct) e.classList.add('distribue'); else requestAnimationFrame(() => e.classList.add('distribue')); }
}

/* ---------- Pages intérieures : petites animations propres ---------- */
/* Le trousseau se balance doucement sur son crochet. */
function trousseau() {
  const t = $('.c-cles');
  if (!t) return;
  boucle(t, (dt, s) => { t.style.transform = `rotate(${Math.sin(s * 1.1) * 2.6 + Math.sin(s * 2.3) * 0.6}deg)`; });
}
/* Le fil des six étapes se trace au défilement. */
function filEtapes() {
  const f = $('.c-fil');
  if (!f || !gsap || !ST()) return;
  gsap.fromTo($('.c-fil-trait'), { '--fil': 0 }, { '--fil': 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top 70%', end: 'bottom 60%', scrub: 0.4 } });
}
/* Le planning se remplit, une case après l'autre, du samedi au samedi. */
/* Les dessins des étapes 5 et 6 (documents prêts, planning) se jouent quand ils arrivent à l'écran : paraphe, coches, réponse,
   puis les semaines qui se remplissent du samedi au samedi. */
function semaines() {
  if (!ST()) return;
  $$('.c-dessin').forEach((d) => {
    let fait = false;
    ST().create({ trigger: d, start: 'top 78%', onEnter: () => { if (!fait) { fait = true; d.classList.add('vu'); } }, onRefresh: (self) => { if (self.progress > 0 && !fait) { fait = true; d.classList.add('vu', 'direct'); } } });
  });
}
/* Trente ans : le chiffre compte depuis zéro quand il arrive à l'écran. */
function trenteAns() {
  const b = $('[data-trente]');
  if (!b || !gsap || !ST()) return;
  let fait = false;
  const o = { n: 0 };
  ST().create({ trigger: b.closest('section'), start: 'top 70%', onEnter: () => { if (fait) return; fait = true; b.textContent = '0'; gsap.to(o, { n: 30, duration: 1.6, ease: 'power2.out', onUpdate: () => { b.textContent = Math.round(o.n); } }); }, onRefresh: (self) => { if (self.progress > 0) fait = true; } });
}
/* Le cachet « Genève » se pose sur la photo du contact. */
function cachet(direct) {
  const c = $('.k-cachet');
  if (c) { if (direct) c.classList.add('pose'); else setTimeout(() => c.classList.add('pose'), 250); }
}
/* 404 : la clé seule respire lentement dans la lumière. */
function cleTourne() {
  const img = $('.introuvable-media img');
  if (!img) return;
  boucle(img, (dt, s) => { img.style.transform = `scale(${1.06 + Math.sin(s * 0.5) * 0.05})`; });
}
/* Contact : deux voies, préremplies par l'adresse (?sujet=location|proprietaire&maison=…). */
function voiesContact() {
  const f = $('.k-formulaire');
  if (!f) return;
  const q = new URLSearchParams(location.search);
  const sujet = q.get('sujet') === 'proprietaire' ? 'proprietaire' : 'location';
  const radio = $(`input[name="sujet"][value="${sujet}"]`, f);
  if (radio) radio.checked = true;
  const maison = q.get('maison');
  const sel = $('#f-maison', f);
  if (maison && sel && [...sel.options].some((o) => o.value === maison)) sel.value = maison;
  const montrer = () => {
    const v = $('input[name="sujet"]:checked', f)?.value || 'location';
    $$('.k-bloc', f).forEach((b) => { b.hidden = b.dataset.voie !== v; });
    if (ST()) ST().refresh();
  };
  f.addEventListener('change', (e) => { if (e.target.name === 'sujet') montrer(); });
  montrer();
}

demarrer({
  preparer() {
    derriere();
    horloge();
    porte();
    guillemets();
    respire();
    filtres();
    fichesVolet();
    trousseau();
    filEtapes();
    semaines();
    trenteAns();
    cleTourne();
    voiesContact();
    rangees();
    let attente = 0;
    addEventListener('resize', () => { clearTimeout(attente); attente = setTimeout(rangees, 200); });
  },
  /* Intro (moins de 3 s) : silhouette, nom en capitales lettre à lettre, trait de laiton ; la silhouette glisse jusqu'à la photo
     d'ouverture, qui s'ouvre ; le titre se dévoile de gauche à droite. */
  jouer() {
    if (!gsap) return null;
    const nom = $('.ouverture-nom');
    if (nom && !nom.dataset.coupe) { nom.dataset.coupe = '1'; nom.innerHTML = nom.textContent.trim().split(/\s+/).map((m) => `<span class="mot">${[...m].map((ch) => `<span class="l">${ch}</span>`).join('')}</span>`).join(' '); }
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { yPercent: 12, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45 }, 0)
      .fromTo('.ouverture-nom .l', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, stagger: 0.018 }, 0.15)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.4)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.55)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.95);
    versObjet(tl, { a: 1.0 });
    const ouv = $('.ouv');
    if (ouv) {
      tl.fromTo('.ouv-ligne', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power2.inOut' }, 1.45)
        .fromTo('.ouv-anim', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 }, 1.6)
        .call(() => ouv.classList.add('ouv-jouee'), null, 2.3);
    }
    if ($('.m-eventail')) tl.call(() => eventail(), null, 1.5);
    if ($('.k-cachet')) tl.call(() => cachet(), null, 1.9);
    return tl;
  },
  etatFinal() {
    eventail(true);
    cachet(true);
    const ouv = $('.ouv');
    if (ouv) ouv.classList.add('ouv-jouee');
    if (gsap) gsap.set('.ouv-ligne, .ouv-anim', { clearProps: 'transform,opacity,clipPath' });
  },
  arrivee() {
    eventail();
    cachet();
    const ouv = $('.ouv');
    if (!gsap || !ouv) return;
    gsap.fromTo('.ouv-ligne', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'power2.inOut', delay: 0.1 });
    gsap.fromTo('.ouv-anim', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, delay: 0.25, onComplete: () => ouv.classList.add('ouv-jouee') });
  },
});
