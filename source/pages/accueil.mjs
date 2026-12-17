/* Accueil des Maisons de Sophy. Moment : « Derrière l'annonce » (data-moment), six feuillets qui se décollent au défilement. */
import { html, brut } from '../../outils/gabarit.mjs';
import { documents, planning } from '../gabarits/dessins.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-1280.webp' };

const prix = (c, m) => {
  const montant = new Intl.NumberFormat(c.l === 'fr' ? 'fr-FR' : 'en-GB').format(m.prix.montant);
  const unite = c.s(m.prix.unite === 'nuit' ? 'commun.nuit' : 'commun.semaine');
  return c.l === 'fr' ? `${m.prix.dès ? 'dès ' : ''}${montant} € ${unite}` : `${m.prix.dès ? 'from ' : ''}€${montant} ${unite}`;
};

/* Plan dessiné de la visite : pièces, portes et piscine de la Villa U Dolce (4 chambres, piscine 12 × 4 m), tracés qui se
   dessinent quand le feuillet arrive, puis les noms des pièces. */
const planVisite = (T) => brut(`<svg class="f-plan" viewBox="0 0 320 200" aria-hidden="true" data-visuel>
  <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path pathLength="1" d="M10 10 H310 V150 H10 Z"/>
    <path pathLength="1" d="M150 10 V150 M230 10 V150 M10 95 H150 M150 80 H310"/>
    <path pathLength="1" d="M150 40 a18 18 0 0 1 -18 18 M230 30 a16 16 0 0 1 16 16 M150 112 a16 16 0 0 0 16 16 M230 100 a16 16 0 0 0 16 16 M60 95 a18 18 0 0 1 18 -18 M100 150 a20 20 0 0 1 20 -20"/>
    <path pathLength="1" d="M60 164 H260 V192 H60 Z" stroke-dasharray="5 6"/>
  </g>
  <g class="f-plan-noms">
    <text x="80" y="58">${T('pSejour')}</text><text x="80" y="128">${T('pCuisine')}</text>
    <text x="190" y="50">${T('pCh')} 1</text><text x="270" y="50">${T('pCh')} 2</text>
    <text x="190" y="120">${T('pCh')} 3</text><text x="270" y="120">${T('pCh')} 4</text>
    <text x="160" y="183" class="f-plan-piscine">${T('pPiscine')}</text>
    <text x="288" y="183" class="f-plan-surface">${T('pSurface')}</text>
  </g>
</svg>`);
/* Le tampon « Fait », posé sur chaque feuillet juste avant qu'il parte. */
const tampon = (texte) => brut(`<span class="f-tampon" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${texte}</b></span>`);
/* La clé, au fond de la scène : elle avance moins vite que les feuillets. */
const cleFond = brut(`<svg class="derriere-cle" viewBox="0 0 200 560" aria-hidden="true" data-visuel><g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="100" r="78"/><circle cx="100" cy="100" r="30"/><path d="M100 178 V520 M100 430 H150 V460 M100 480 H140 V508 M100 300 h22"/></g></svg>`);

const iconeHorloge = brut('<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 10 V20 L27 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
const iconeLit = brut('<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 30 V12 M5 22 H35 V30 M5 26 H35 M10 22 v-5 h9 v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
const iconePorte = brut('<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 35 V6 H30 V35 M6 35 H34 M24 21 h2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
const iconeLinge = brut('<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 14 H34 V20 H6 Z M8 20 H32 V26 H8 Z M6 26 H34 V32 H6 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>');

export default (c) => {
  const T = (k) => c.t(`accueil.moment.${k}`);
  const temoins = ['damien', 'michel', 'alexandra'];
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
  <ul class="conteneur cats-liste rangee" data-anime="cascade" data-rangee data-rangee-label="${c.s('accueil.maisons.glisser')}">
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
    ${cleFond}
    <div class="derriere-texte">
      <h2 class="derriere-titre">${T('titre')}</h2>
      <div class="derriere-etats">
        <div class="derriere-etat derriere-etat--intro">
          <p class="derriere-intro">${T('intro')}</p>
          <p class="derriere-invite" aria-hidden="true"><span>${T('invite')}</span><i></i></p>
        </div>
        <div class="derriere-etat derriere-etat--etapes" aria-hidden="true">
          <p class="derriere-compteur" data-indicateur><span>${T('etape')}</span> <b data-compteur-etape>1</b> <span>${T('sur')} 6</span></p>
          <ol class="derriere-barre">${[1, 2, 3, 4, 5, 6].map((i) => html`<li style="--i:${i}"></li>`)}</ol>
          <ol class="derriere-sommaire">${['f1Titre', 'f2Titre', 'f3Titre', 'f4Titre', 'f5Titre', 'f6Titre'].map((k, i) => html`<li><span class="ds-num">${i + 1}</span><span class="ds-nom">${T(k)}</span><svg class="ds-coche" viewBox="0 0 16 16"><path pathLength="1" d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></li>`)}</ol>
        </div>
        <div class="derriere-etat derriere-etat--fin">
          <p>${T('fin')}</p>
          <p class="derriere-actions">${c.lien('contact', { params: 'sujet=proprietaire', classe: 'bouton', texte: T('finAction'), attrs: 'data-survol="magnetique"' })}${c.lien('conciergerie', { classe: 'lien-fleche', texte: T('finLien') })}</p>
        </div>
      </div>
    </div>
    <div class="feuillets">
      <article class="feuillet feuillet--annonce" data-effet="derriere-l-annonce">
        ${c.media({ nom: 'annonce-u-dolce', alt: c.s('accueil.moment.annonceAlt'), classe: 'annonce-media', sizes: '(max-width: 760px) 90vw, 520px' })}
        <p class="annonce-tampon" aria-hidden="true"><b>${T('pret')}</b></p>
        <div class="annonce-corps">
          <p class="annonce-site">${T('annonceSite')}</p>
          <h3>${T('annonceNom')}</h3>
          <p class="annonce-lieu">${T('annonceLieu')}</p>
          <p class="annonce-chiffres">${T('annonceChiffres')}</p>
          <p class="annonce-prix" data-prix>${T('annoncePrix')}</p>
        </div>
      </article>
      <article class="feuillet f1"><header><span class="f-num">1</span><h3>${T('f1Titre')}</h3></header>${tampon(c.s('accueil.moment.fait'))}<p>${T('f1Texte')}</p><div class="f-illus">${planVisite((k) => c.s(`accueil.moment.${k}`))}</div></article>
      <article class="feuillet f2"><header><span class="f-num">2</span><h3>${T('f2Titre')}</h3></header>${tampon(c.s('accueil.moment.fait'))}<p class="masque-ecran-bas">${T('f2Texte')}</p>
        <div class="f-illus f2-illus">
          <div class="f2-photos">${['u-dolce-paysage', 'maisons/villa-u-dolce-3', 'maisons/villa-u-dolce-4'].map((n) => c.media({ nom: n, alt: '', classe: 'f2-photo', sizes: '160px' }))}</div>
          <ul class="f2-inventaire">${[1, 2, 3, 4, 5, 6].map((i) => html`<li style="--i:${i}">${T(`inv${i}`)}</li>`)}</ul>
        </div></article>
      <article class="feuillet f3"><header><span class="f-num">3</span><h3>${T('f3Titre')}</h3></header>${tampon(c.s('accueil.moment.fait'))}<p>${T('f3Texte')}</p>
        <ul class="f-illus f3-liste">
          <li style="--i:0">${iconeHorloge}<span>${T('f3a')}</span></li><li style="--i:1">${iconeLit}<span>${T('f3b')}</span></li><li style="--i:2">${iconePorte}<span>${T('f3c')}</span></li><li style="--i:3">${iconeLinge}<span>${T('f3d')}</span></li>
        </ul></article>
      <article class="feuillet f4"><header><span class="f-num">4</span><h3>${T('f4Titre')}</h3></header>${tampon(c.s('accueil.moment.fait'))}<p>${T('f4Texte')}</p>
        <div class="f-illus f4-scene" aria-hidden="true">
          <div class="f4-navigateur">
            <div class="f4-barre"><i></i><i></i><i></i><span>${T('annonceSite')}</span></div>
            <div class="f4-page">${c.media({ nom: 'annonce-u-dolce', alt: '', classe: 'f4-photo', sizes: '220px' })}<div class="f4-infos"><b>${T('annonceNom')}</b><small>${T('annonceLieu')}</small><small>${T('f4Chiffres')}</small><strong>${T('annoncePrix')}</strong><span class="f4-bouton">${T('f4Bouton')}</span></div></div>
          </div>
          <svg class="f4-curseur" viewBox="0 0 24 24"><path d="M5 3 L19 12.5 L12.2 13.8 L9 20.5 Z" fill="#fff" stroke="#22171a" stroke-width="1.6" stroke-linejoin="round"/></svg>
        </div></article>
      <article class="feuillet f5"><header><span class="f-num">5</span><h3>${T('f5Titre')}</h3></header>${tampon(c.s('accueil.moment.fait'))}<p>${T('f5Texte')}</p>
        <div class="f-illus">${documents(T)}</div></article>
      <article class="feuillet f6"><header><span class="f-num">6</span><h3>${T('f6Titre')}</h3></header>${tampon(c.s('accueil.moment.fait'))}<p>${T('f6Texte')}</p>
        <div class="f-illus f6-planning">${planning(T, c.l)}</div></article>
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
    <ul class="temoins-liste rangee" data-anime="cascade" data-effet="traits-temoins" data-rangee data-rangee-label="${c.s('accueil.temoins.glisser')}">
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
