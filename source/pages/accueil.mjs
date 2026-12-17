/* Accueil des Maisons de Sophy. Moment : « Derrière l'annonce » (data-moment), six feuillets qui se décollent au défilement. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-1280.webp' };

const prix = (c, m) => {
  const montant = new Intl.NumberFormat(c.l === 'fr' ? 'fr-FR' : 'en-GB').format(m.prix.montant);
  const unite = c.s(m.prix.unite === 'nuit' ? 'commun.nuit' : 'commun.semaine');
  return c.l === 'fr' ? `${m.prix.dès ? 'dès ' : ''}${montant} € ${unite}` : `${m.prix.dès ? 'from ' : ''}€${montant} ${unite}`;
};

/* Plan dessiné de la visite : pièces et portes, tracés qui se dessinent quand le feuillet arrive. */
const planVisite = brut(`<svg class="f-plan" viewBox="0 0 320 200" aria-hidden="true" data-visuel>
  <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path pathLength="1" d="M10 10 H310 V190 H10 Z"/>
    <path pathLength="1" d="M130 10 V120 M10 120 H200 M200 120 V190 M240 10 V80 H310"/>
    <path pathLength="1" d="M130 70 a22 22 0 0 1 22 22 M60 120 a20 20 0 0 0 -20 20 M200 150 a18 18 0 0 1 18 -18"/>
    <path pathLength="1" d="M30 30 h70 v40 h-70 z M220 140 h70 v34 h-70 z" stroke-dasharray="4 6"/>
  </g>
</svg>`);

const iconeHorloge = brut('<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 10 V20 L27 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
const iconeLit = brut('<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 30 V12 M5 22 H35 V30 M5 26 H35 M10 22 v-5 h9 v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const iconePorte = brut('<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 35 V6 H30 V35 M6 35 H34 M24 21 h2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
const iconeLinge = brut('<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 14 H34 V20 H6 Z M8 20 H32 V26 H8 Z M6 26 H34 V32 H6 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>');

export default (c) => {
  const T = (k) => c.t(`accueil.moment.${k}`);
  const temoins = ['michel', 'catherine', 'laura', 'damien', 'hugo', 'florence', 'alexandra'];
  const jours = c.l === 'fr' ? ['S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S'] : ['S', 'S', 'M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T', 'W', 'T', 'F', 'S'];
  return html`
<section class="ouv ecran" id="debut">
  ${c.media({ nom: 'ouverture', alt: c.s('accueil.hero.legende'), cadrage: '50% 60%', cadrageMobile: '50% 55%', priorite: true, classe: 'ouv-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="photo-respire"' })}
  <div class="ouv-texte conteneur">
    <p class="surtitre ouv-anim masque-ecran-bas">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-ligne">${c.t('accueil.hero.titre')}</span></h1>
    <p class="ouv-intro ouv-anim masque-ecran-tres-bas">${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions ouv-anim">
      ${c.lien('maisons', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('conciergerie', { classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('accueil.hero.action2') })}
    </p>
    <p class="ouv-info ouv-anim" data-info-cle>${c.t('accueil.hero.info')}</p>
  </div>
  <p class="ouv-legende ouv-anim masque-ecran-bas">${c.t('accueil.hero.legende')}</p>
</section>

<section class="cats fond-ivoire" id="maisons">
  <div class="conteneur cats-tete">
    <h2 data-anime="lignes">${c.t('accueil.maisons.titre')}</h2>
    <svg class="horizon" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true" data-visuel data-fx="trace" data-effet="horizon">
      <path data-fx-trait d="M0 52 L60 30 L95 44 L150 8 L205 40 L240 26 L300 50 C330 50 340 40 370 40 S410 52 440 46 S480 36 510 42 S560 52 600 44" fill="none" stroke="currentColor" stroke-width="2"/>
    </svg>
    <p data-anime>${c.t('accueil.maisons.texte')}</p>
  </div>
  <ul class="conteneur cats-liste" data-anime="cascade">
    ${[['mer', 'cat-mer'], ['montagne', 'cat-montagne'], ['ailleurs', 'cat-ailleurs']].map(([d, img]) => html`<li class="cat">
      <a class="cat-lien" href="${c.url('maisons', '', `destination=${d}`)}" data-libelle="${c.libelle('maisons')}">
        ${c.media({ nom: img, alt: '', classe: 'cat-media', sizes: '(max-width: 760px) 100vw, 33vw', attrs: 'data-survol="incline"' })}
        <span class="cat-nom">${c.t(`accueil.maisons.${d}`)}</span>
        <span class="cat-detail">${c.t(`accueil.maisons.${d}Detail`)}</span>
        <span class="cat-prix" data-prix>${c.t(`accueil.maisons.${d}Prix`)}</span>
      </a>
    </li>`)}
  </ul>
  <p class="conteneur cats-pied" data-anime>${c.lien('maisons', { classe: 'lien-fleche', texte: c.t('accueil.maisons.lien') })}</p>
</section>

<section class="derriere" id="derriere" data-moment data-scene data-entete-cache data-etat="0">
  <div class="derriere-cadre" data-collant>
    <div class="derriere-texte">
      <h2 class="derriere-titre">${T('titre')}</h2>
      <div class="derriere-etats">
        <p class="derriere-etat derriere-etat--intro">${T('intro')}</p>
        <div class="derriere-etat derriere-etat--etapes" aria-hidden="true">
          <p class="derriere-compteur" data-indicateur><span>${T('etape')}</span> <b data-compteur-etape>1</b> <span>${T('sur')} 6</span></p>
          <ol class="derriere-barre">${[1, 2, 3, 4, 5, 6].map((i) => html`<li style="--i:${i}"></li>`)}</ol>
        </div>
        <div class="derriere-etat derriere-etat--fin">
          <p>${T('fin')}</p>
          <p class="derriere-actions">${c.lien('contact', { params: 'sujet=proprietaire', classe: 'bouton', texte: T('finAction') })}${c.lien('conciergerie', { classe: 'lien-fleche', texte: T('finLien') })}</p>
        </div>
      </div>
    </div>
    <div class="feuillets">
      <article class="feuillet feuillet--annonce" data-effet="derriere-l-annonce">
        ${c.media({ nom: 'annonce-u-dolce', alt: c.s('accueil.moment.annonceAlt'), classe: 'annonce-media', sizes: '(max-width: 760px) 90vw, 520px' })}
        <div class="annonce-corps">
          <p class="annonce-site">${T('annonceSite')}</p>
          <h3>${T('annonceNom')}</h3>
          <p class="annonce-lieu">${T('annonceLieu')}</p>
          <p class="annonce-chiffres">${T('annonceChiffres')}</p>
          <p class="annonce-prix" data-prix>${T('annoncePrix')}</p>
        </div>
      </article>
      <article class="feuillet f1"><header><span class="f-num">1</span><h3>${T('f1Titre')}</h3></header><p>${T('f1Texte')}</p><div class="f-illus">${planVisite}</div></article>
      <article class="feuillet f2"><header><span class="f-num">2</span><h3>${T('f2Titre')}</h3></header><p class="masque-ecran-bas">${T('f2Texte')}</p>
        <div class="f-illus f2-illus">
          <div class="f2-photos">${['u-dolce-paysage', 'maisons/villa-u-dolce-3', 'maisons/villa-u-dolce-4'].map((n) => c.media({ nom: n, alt: '', classe: 'f2-photo', sizes: '160px' }))}</div>
          <ul class="f2-inventaire">${[1, 2, 3, 4, 5, 6].map((i) => html`<li style="--i:${i}">${T(`inv${i}`)}</li>`)}</ul>
        </div></article>
      <article class="feuillet f3"><header><span class="f-num">3</span><h3>${T('f3Titre')}</h3></header><p>${T('f3Texte')}</p>
        <ul class="f-illus f3-liste">
          <li>${iconeHorloge}<span>${T('f3a')}</span></li><li>${iconeLit}<span>${T('f3b')}</span></li><li>${iconePorte}<span>${T('f3c')}</span></li><li>${iconeLinge}<span>${T('f3d')}</span></li>
        </ul></article>
      <article class="feuillet f4"><header><span class="f-num">4</span><h3>${T('f4Titre')}</h3></header><p>${T('f4Texte')}</p>
        <div class="f-illus f4-navigateur" aria-hidden="true">
          <div class="f4-barre"><i></i><i></i><i></i><span>${T('annonceSite')}</span></div>
          <div class="f4-page">${c.media({ nom: 'annonce-u-dolce', alt: '', classe: 'f4-photo', sizes: '200px' })}<div><b>${T('annonceNom')}</b><span></span><span></span><span class="court"></span></div></div>
        </div></article>
      <article class="feuillet f5"><header><span class="f-num">5</span><h3>${T('f5Titre')}</h3></header><p>${T('f5Texte')}</p>
        <div class="f-illus f5-docs">${['f5a', 'f5b', 'f5c'].map((k, i) => html`<div class="f5-doc" style="--i:${i}"><b>${T(k)}</b><span></span><span></span><span class="court"></span></div>`)}</div></article>
      <article class="feuillet f6"><header><span class="f-num">6</span><h3>${T('f6Titre')}</h3></header><p>${T('f6Texte')}</p>
        <div class="f-illus f6-planning"><p class="f6-exemple">${T('f6Exemple')}</p>
          <ol class="f6-jours">${jours.map((j, i) => html`<li class="${i === 0 || i === 7 || i === 14 ? 'samedi' : ''}${i < 7 ? ' loue' : i < 14 ? ' loue2' : ''}">${j}</li>`)}</ol>
          <p class="f6-legende"><span><i style="background:#ead9c0"></i>${T('f6Semaine1')}</span><span><i style="background:#e7c9cd"></i>${T('f6Semaine2')}</span><span><i style="background:var(--bordeaux)"></i>${T('f6Samedi')}</span></p>
        </div></article>
    </div>
  </div>
</section>

<section class="sophy-bloc" id="sophy">
  <div class="conteneur sophy-grille">
    ${c.media({ nom: 'sophy', alt: c.s('pages.sophy.partageAlt'), classe: 'sophy-portrait', sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-anime="rideau"' })}
    <div class="sophy-texte">
      <p class="surtitre" data-anime>${c.t('accueil.sophy.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.sophy.titre')}</h2>
      <p data-anime>${c.t('accueil.sophy.texte')}</p>
      <blockquote class="sophy-citation" data-anime="mots"><p>${c.t('accueil.sophy.citation')}</p></blockquote>
      <p data-anime>${c.lien('sophy', { classe: 'lien-fleche', texte: c.t('accueil.sophy.lien') })}</p>
    </div>
    <figure class="sophy-carte" aria-label="${c.s('accueil.sophy.carteTitre')}">
      <p class="sophy-chiffre"><b>${c.t('accueil.sophy.chiffre')}</b><span>${c.t('accueil.sophy.chiffreDetail')}</span></p>
      <svg viewBox="0 0 400 400" data-visuel data-fx="trace" data-effet="fils-de-geneve" aria-hidden="true">
        <g class="fils" fill="none" stroke="currentColor" stroke-width="1.6">
          <path data-fx-trait d="M269 62 Q 290 70 285 88"/>
          <path data-fx-trait d="M269 62 Q 240 120 245 152"/>
          <path data-fx-trait d="M269 62 Q 340 140 335 205"/>
          <path data-fx-trait d="M269 62 Q 150 80 88 148"/>
          <path data-fx-trait d="M269 62 Q 120 200 55 338"/>
        </g>
        <g class="points">
          <circle cx="269" cy="62" r="7" class="point-geneve"/>
          <circle cx="285" cy="88" r="5"/><circle cx="245" cy="152" r="5"/><circle cx="335" cy="205" r="5"/><circle cx="88" cy="148" r="5"/><circle cx="55" cy="338" r="5"/>
        </g>
      </svg>
      <ul class="sophy-lieux">
        <li style="--x:67%;--y:13%" class="geneve">${c.t('accueil.sophy.geneve')}</li>
        <li style="--x:73%;--y:25%">${c.t('accueil.sophy.valdisere')}</li>
        <li style="--x:61%;--y:41%" class="dessous">${c.t('accueil.sophy.provence')}</li>
        <li style="--x:84%;--y:54%">${c.t('accueil.sophy.corse')}</li>
        <li style="--x:22%;--y:40%">${c.t('accueil.sophy.basque')}</li>
        <li style="--x:14%;--y:87%">${c.t('accueil.sophy.maroc')}</li>
      </ul>
    </figure>
  </div>
</section>

<section class="arrivee fond-ivoire" id="arrivee">
  <div class="conteneur arrivee-grille">
    <div class="arrivee-tete">
      <h2 data-anime="lignes">${c.t('accueil.arrivee.titre')}</h2>
      <p data-anime>${c.t('accueil.arrivee.texte')}</p>
      <figure class="horloge" aria-label="${c.s('accueil.arrivee.horloge')}" data-effet="horloge-arrivee">
        <svg viewBox="0 0 200 200" aria-hidden="true" data-visuel>
          <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/>
          ${brut(Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<line x1="${100 + Math.sin(a) * 78}" y1="${100 - Math.cos(a) * 78}" x2="${100 + Math.sin(a) * 88}" y2="${100 - Math.cos(a) * 88}" stroke="currentColor" stroke-width="2"/>`; }).join(''))}
          <path class="horloge-arc" pathLength="1" d="M 100 12 A 88 88 0 0 1 176.2 144" fill="none" stroke-width="10" stroke-linecap="round"/>
          <line class="horloge-aiguille" x1="100" y1="100" x2="100" y2="40" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
          <circle cx="100" cy="100" r="6" fill="currentColor"/>
        </svg>
        <figcaption><b>16 h</b> <span>→</span> <b>20 h</b></figcaption>
      </figure>
    </div>
    <ul class="arrivee-liste" data-anime="cascade">
      ${[1, 2, 3, 4].map((i) => html`<li><b>${c.t(`accueil.arrivee.a${i}`)}</b><span>${c.t(`accueil.arrivee.a${i}d`)}</span></li>`)}
    </ul>
    ${c.media({ nom: 'grok/linge-plie', alt: c.s('accueil.arrivee.lingeAlt'), classe: 'arrivee-media', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="temoins" id="temoignages">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('accueil.temoins.titre')}</h2>
    <p class="temoins-note" data-anime>${c.t('accueil.temoins.note')}</p>
    <ul class="temoins-liste" data-anime="cascade" data-effet="traits-temoins">
      ${temoins.map((k) => html`<li class="temoin"><p>${c.t(`temoignages.${k}`)}</p><p class="temoin-qui">${c.t(`temoignages.${k}Qui`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="appel" id="appel">
  <div class="appel-porte" data-effet="porte-entrouverte">
    ${c.media({ nom: 'appel-feu', alt: '', classe: 'appel-media', sizes: '100vw', cadrage: '60% 50%' })}
  </div>
  <div class="conteneur appel-texte">
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions" data-anime>${c.lien('maisons', { classe: 'bouton', texte: c.t('accueil.appel.action') })}${c.lien('contact', { params: 'sujet=proprietaire', classe: 'bouton bouton--contour', texte: c.t('accueil.appel.action2') })}</p>
  </div>
</section>
`;
};
