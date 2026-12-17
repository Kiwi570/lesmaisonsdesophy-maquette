/* La conciergerie : pour les propriétaires. Ouverture « Confiez-moi vos clés », six étapes sur un fil, planning, témoignages. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'conciergerie', fichier: 'conciergerie', imagePartage: 'conciergerie-chambre-960.webp' };

export default (c) => {
  const T = (k) => c.t(`conciergerie.${k}`);
  const jours = c.l === 'fr' ? ['S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S', 'D', 'L', 'M', 'M', 'J', 'V', 'S'] : ['S', 'S', 'M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const etapes = [
    { n: 1, img: 'grok/carnet-plan', alt: c.s('conciergerie.e1Alt') },
    { n: 2, img: 'conciergerie-chambre', alt: c.s('conciergerie.e2Alt') },
    { n: 3, img: 'lits-faits', alt: c.s('conciergerie.e3Alt') },
    { n: 4, img: 'maisons/villa-u-dolce-2', alt: c.s('conciergerie.e4Alt') },
    { n: 5 },
    { n: 6 },
  ];
  const proprios = ['michel', 'catherine', 'laura', 'hugo', 'florence'];
  return html`
<section class="c-ouv" id="debut">
  <div class="conteneur c-ouv-grille">
    <div>
      <p class="surtitre" data-anime>${T('ouv.surtitre')}</p>
      <h1 class="c-ouv-titre" data-anime="lignes">${T('ouv.titre')}</h1>
      <p data-anime class="masque-ecran-bas">${T('ouv.texte')}</p>
      <p data-anime>${c.lien('contact', { params: 'sujet=proprietaire', classe: 'bouton', texte: T('ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="c-ouv-info" data-info-cle data-anime>${T('ouv.info')}</p>
    </div>
    <div class="c-trousseau" data-iris-centre>
      <div class="c-crochet" aria-hidden="true"></div>
      ${c.media({ nom: 'grok/cles-laiton', alt: c.s('conciergerie.ouv.alt'), priorite: true, classe: 'c-cles', sizes: '(max-width: 760px) 90vw, 45vw', attrs: 'data-effet="trousseau"' })}
    </div>
  </div>
</section>

<section class="c-etapes fond-ivoire" id="etapes">
  <div class="conteneur">
    <h2 data-anime="lignes">${T('etapes.titre')}</h2>
    <p class="c-etapes-intro" data-anime>${T('etapes.texte')}</p>
    <ol class="c-fil">
      <li class="c-fil-trait" aria-hidden="true" data-effet="fil-des-etapes"><span></span></li>
      ${etapes.map((e) => html`<li class="c-etape" id="etape-${e.n}">
        <span class="c-etape-num" aria-hidden="true">${e.n}</span>
        <div class="c-etape-texte">
          <h3 data-anime="lignes">${T(`e${e.n}Titre`)}</h3>
          <p data-anime>${T(`e${e.n}Texte`)}</p>
        </div>
        ${e.img ? c.media({ nom: e.img, alt: e.alt, classe: 'c-etape-media', sizes: '(max-width: 760px) 90vw, 30vw', attrs: 'data-anime="rideau"' }) : e.n === 5
          ? html`<div class="c-docs" data-anime="cascade">${['f5a', 'f5b', 'f5c'].map((k) => html`<div class="f5-doc"><b>${c.t(`accueil.moment.${k}`)}</b><span></span><span></span><span class="court"></span></div>`)}</div>`
          : html`<div class="c-planning" data-effet="semaines"><p class="f6-exemple">${c.t('accueil.moment.f6Exemple')}</p><ol class="c-jours">${jours.map((j, i) => html`<li class="${i % 7 === 0 ? 'samedi' : ''}" style="--i:${i}">${j}</li>`)}</ol><p class="f6-legende"><span><i style="background:var(--bordeaux)"></i>${c.t('accueil.moment.f6Samedi')}</span></p></div>`}
      </li>`)}
    </ol>
  </div>
</section>

<section class="c-europe" id="europe">
  <div class="conteneur">
    <h2 data-anime="lignes">${T('europe.titre')}</h2>
    <p data-anime>${T('europe.texte')}</p>
    <ul class="c-lieux" data-anime="cascade">${['Val d’Isère', 'Marseille', 'Six-Fours-les-Plages', 'Saint-Tropez', 'Porto-Vecchio', 'Anglet', 'Saint-Rémy-de-Provence', 'Marrakech'].map((v) => html`<li>${v}</li>`)}<li class="c-lieux-plus">${T('europe.plus')}</li></ul>
  </div>
</section>

<section class="c-proprios" id="temoignages">
  <div class="conteneur">
    <h2 data-anime="lignes">${T('proprios.titre')}</h2>
    <p class="temoins-note" data-anime>${c.t('accueil.temoins.note')}</p>
    <ul class="temoins-liste c-proprios-liste" data-anime="cascade">
      ${proprios.map((k) => html`<li class="temoin"><p>${c.t(`temoignages.${k}`)}</p><p class="temoin-qui">${c.t(`temoignages.${k}Qui`)}</p></li>`)}
    </ul>
  </div>
</section>

<section class="c-fin fond-ivoire" id="contact">
  <div class="conteneur c-fin-carte">
    <h2 data-anime="lignes">${T('fin.titre')}</h2>
    <p data-anime>${T('fin.texte')}</p>
    <p class="c-fin-actions" data-anime>${c.lien('contact', { params: 'sujet=proprietaire', classe: 'bouton', texte: T('fin.action') })}<a class="lien-fleche" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
  </div>
</section>
`;
};
