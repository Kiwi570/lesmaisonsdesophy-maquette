/* La conciergerie : pour les propriétaires. Ouverture « Confiez-moi vos clés », six étapes sur un fil, planning, témoignages. */
import { html, brut } from '../../outils/gabarit.mjs';
import { documents, planning } from '../gabarits/dessins.mjs';

/* Une icône tracée par étape : le plan de la visite, l'appareil photo, la clé remise, l'écran de l'annonce, le contrat, le calendrier. */
const ICONES = [
  'M3 4h12v12H3z M9 4v6H3 M15 10H9 M17 13a4 4 0 1 1 0 8 4 4 0 1 1 0-8 M20 20l2.5 2.5',
  'M3 8h4l2-3h6l2 3h4v11H3z M12 9a4 4 0 1 1 0 8 4 4 0 1 1 0-8',
  'M7 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8 M11 12h10 M17 12v3 M20 12v2',
  'M3 5h18v12H3z M8 21h8 M12 17v4 M3 8h18',
  'M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h5',
  'M3 6h18v15H3z M3 10h18 M8 3v5 M16 3v5 M7 14h3 M7 17h3 M14 14h3',
];
const icone = (i) => brut(`<svg class="c-etape-icone" viewBox="0 0 24 24" aria-hidden="true" data-visuel data-fx="trace"><path data-fx-trait d="${ICONES[i]}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`);

export const page = { cle: 'conciergerie', fichier: 'conciergerie', imagePartage: 'conciergerie-chambre-960.webp' };

export default (c) => {
  const T = (k) => c.t(`conciergerie.${k}`);
  const M = (k) => c.t(`accueil.moment.${k}`);
  const etapes = [
    { n: 1, img: 'grok/carnet-plan', alt: c.s('conciergerie.e1Alt') },
    { n: 2, img: 'conciergerie-chambre', alt: c.s('conciergerie.e2Alt') },
    { n: 3, img: 'lits-faits', alt: c.s('conciergerie.e3Alt') },
    { n: 4, img: 'maisons/villa-u-dolce-2', alt: c.s('conciergerie.e4Alt') },
    { n: 5 },
    { n: 6 },
  ];
  const proprios = ['catherine', 'laura', 'hugo', 'florence'];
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
          ${icone(e.n - 1)}
          <h3 data-anime="lignes">${T(`e${e.n}Titre`)}</h3>
          <p data-anime>${T(`e${e.n}Texte`)}</p>
        </div>
        ${e.img ? c.media({ nom: e.img, alt: e.alt, classe: 'c-etape-media', sizes: '(max-width: 760px) 90vw, 30vw', attrs: 'data-anime="rideau"' }) : e.n === 5
          ? html`<div class="c-dessin" data-effet="documents-prets">${documents(M)}</div>`
          : html`<div class="c-dessin c-planning" data-effet="semaines">${planning(M, c.l)}</div>`}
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
    <ul class="temoins-liste c-proprios-liste rangee" data-anime="cascade" data-rangee data-rangee-label="${c.s('conciergerie.proprios.glisser')}">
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
