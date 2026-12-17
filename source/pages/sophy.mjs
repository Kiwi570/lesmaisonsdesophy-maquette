/* Sophy : portrait en grand, son parcours en trois temps, Val d'Isère, sa phrase, ce qu'elle cherche dans une maison. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'sophy', fichier: 'sophy', imagePartage: 'sophy-800.webp' };

export default (c) => {
  const T = (k) => c.t(`sophy.${k}`);
  return html`
<section class="s-ouv" id="debut">
  <div class="s-ouv-photo">${c.media({ nom: 'sophy', alt: c.s('pages.sophy.partageAlt'), priorite: true, classe: 's-portrait', sizes: '(max-width: 760px) 60vw, 420px', cadrage: '50% 30%', attrs: 'data-iris-centre data-anime="rideau"' })}</div>
  <div class="s-ouv-texte">
    <p class="surtitre" data-anime>${T('ouv.surtitre')}</p>
    <h1 class="s-ouv-titre" data-anime="lignes">${T('ouv.titre')}</h1>
    <p data-anime class="masque-ecran-bas">${T('ouv.texte')}</p>
    <p data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('commun.ecrire'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="s-ouv-info" data-info-cle data-anime>${T('ouv.info')}</p>
  </div>
</section>

<section class="s-temps fond-ivoire" id="parcours">
  <div class="conteneur">
    <h2 data-anime="lignes">${T('temps.titre')}</h2>
    <div class="s-frise">
      <svg class="s-frise-trait" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true" data-visuel data-fx="trace" data-effet="frise-famille">
        <path data-fx-trait d="M10 20 C 200 2, 300 38, 500 20 S 800 2, 990 20" fill="none" stroke="currentColor" stroke-width="2"/>
      </svg>
      <ol class="s-frise-liste" data-anime="cascade">
        ${[1, 2, 3].map((i) => html`<li><span class="s-frise-n">${i}</span><h3>${T(`temps.t${i}`)}</h3><p>${T(`temps.t${i}Texte`)}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="s-val" id="val-d-isere">
  <div class="conteneur s-val-grille">
    <div>
      <p class="s-trente" data-effet="trente-ans"><b data-trente>30</b><span>${T('val.ans')}</span></p>
      <h2 data-anime="lignes">${T('val.titre')}</h2>
      <p data-anime>${T('val.texte')}</p>
      <p data-anime>${c.lien('maisons', { params: 'destination=montagne', classe: 'lien-fleche', texte: T('val.lien') })}</p>
    </div>
    ${c.media({ nom: 'val-isere-village', alt: c.s('sophy.val.alt'), classe: 's-val-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="s-phrase fond-ivoire" id="phrase">
  <blockquote class="conteneur s-phrase-bloc">
    <p data-anime="mots">${c.t('accueil.sophy.citation')}</p>
    <footer data-anime>Sophy Pomeranc</footer>
  </blockquote>
</section>

<section class="s-cherche" id="ce-qu-elle-cherche">
  <div class="conteneur">
    <h2 data-anime="lignes">${T('cherche.titre')}</h2>
    <p data-anime class="s-cherche-intro">${T('cherche.texte')}</p>
    <ul class="s-trois rangee" data-anime="cascade" data-rangee data-rangee-label="${c.s('sophy.cherche.glisser')}">
      ${[['cachet', 'maisons/le-centre-du-village-1'], ['confort', 'maisons/villa-u-dolce-3'], ['emplacement', 'maisons/la-residence-de-l-isere-1']].map(([k, n]) => html`<li>
        ${c.media({ nom: n, alt: c.s(`sophy.cherche.${k}Alt`), classe: 's-trois-media', sizes: '(max-width: 760px) 82vw, 33vw', attrs: 'data-survol="incline"' })}
        <h3>${T(`cherche.${k}`)}</h3><p>${T(`cherche.${k}Texte`)}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="s-fin" id="ecrire">
  <div class="conteneur s-fin-bande">
    <p class="s-fin-titre" data-anime="mots">${T('fin.titre')}</p>
    <p data-anime><a class="s-fin-mail" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    <p data-anime>${c.lien('contact', { classe: 'bouton', texte: T('fin.action') })}</p>
  </div>
</section>
`;
};
