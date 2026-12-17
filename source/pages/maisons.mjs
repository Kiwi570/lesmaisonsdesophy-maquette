/* Les maisons : 17 cartes filtrables, et la fiche complète de chaque maison (volet avec JavaScript, liste sans). */
import { html, brut } from '../../outils/gabarit.mjs';

/* Pictogrammes des cartes : personnes, chambres, piscine, cheminée. */
const PICTOS = {
  personnes: 'M8 7a3 3 0 1 1 0 .1 M3 20c0-3.3 2.2-5.5 5-5.5s5 2.2 5 5.5 M16.5 9a2.4 2.4 0 1 1 0 .1 M15 14.6c3 .1 5 2 5 5.4',
  chambres: 'M3 19V7 M3 15h18v4 M3 12h18 M7 12V9.5h5V12',
  piscine: 'M2 15c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5 M2 19c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5 M7 12V5a2 2 0 0 1 4 0 M15 12V5a2 2 0 0 1 4 0 M7 8h8',
  cheminee: 'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2.5 3.5-.5-3 .5-6 0-8.5z',
};
const picto = (k) => brut(`<svg class="picto" viewBox="0 0 24 24" aria-hidden="true"><path d="${PICTOS[k]}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`);

export const page = { cle: 'maisons', fichier: 'maisons', imagePartage: 'cat-mer-800.webp' };

export const prixTexte = (c, m) => {
  const n = new Intl.NumberFormat(c.l === 'fr' ? 'fr-FR' : 'en-GB').format(m.prix.montant);
  const u = c.s(m.prix.unite === 'nuit' ? 'commun.nuit' : 'commun.semaine');
  return c.l === 'fr' ? `${m.prix.dès ? 'dès ' : ''}${n} € ${u}` : `${m.prix.dès ? 'from ' : ''}€${n} ${u}`;
};

export default (c) => {
  const M = c.donnees.maisons;
  const D = (d) => c.s(`maisons.dest.${d}`);
  const chiffres = (m) => [m.personnesTexte, m.chambresTexte, m.surface].filter(Boolean);
  return html`
<section class="m-ouv" id="debut">
  <div class="conteneur m-ouv-grille">
    <div class="m-ouv-texte">
      <p class="surtitre" data-anime>${c.t('maisons.ouv.surtitre')}</p>
      <h1 class="m-ouv-titre" data-anime="lignes"><span>17</span> ${c.t('maisons.ouv.titre')}</h1>
      <p data-anime class="masque-ecran-bas">${c.t('maisons.ouv.texte')}</p>
      <p class="m-ouv-actions" data-anime><a class="bouton" href="#liste" data-action-principale data-sans-transition>${c.t('maisons.ouv.action')}</a></p>
      <p class="m-ouv-info" data-info-cle data-anime>${c.t('maisons.ouv.info')}</p>
    </div>
    <div class="m-eventail" data-iris-centre data-effet="cartes-distribuees" aria-hidden="true">
      ${[['cat-mer', 'mer'], ['cat-montagne', 'montagne'], ['maisons/villa-dar-saada-1', 'ailleurs']].map(([n, d], i) => html`<div class="m-carte" style="--i:${i}">${c.media({ nom: n, alt: '', classe: 'm-carte-media', sizes: '(max-width: 760px) 40vw, 18vw', priorite: i === 1 })}<span>${c.s(`maisons.court.${d}`)}</span></div>`)}
    </div>
  </div>
</section>

<section class="m-liste fond-ivoire" id="liste">
  <form class="filtres conteneur" data-filtres aria-label="${c.s('maisons.filtres.titre')}" action="#liste">
    <div class="filtres-groupe" role="group" aria-label="${c.s('maisons.filtres.destination')}">
      ${['tout', 'mer', 'montagne', 'ailleurs'].map((d) => html`<button type="button" class="filtre" data-destination="${d}" aria-pressed="${d === 'tout' ? 'true' : 'false'}">${d === 'tout' ? c.t('maisons.filtres.toutes') : c.t(`maisons.dest.${d}`)}</button>`)}
    </div>
    <div class="filtres-groupe">
      <label class="filtre-select"><span>${c.t('maisons.filtres.personnes')}</span>
        <select name="personnes" data-personnes>
          <option value="0">${c.t('maisons.filtres.tous')}</option>
          ${[2, 4, 6, 8, 12].map((n) => html`<option value="${n}">${n}+</option>`)}
        </select></label>
      <button type="button" class="filtre" data-option="piscine" aria-pressed="false">${c.t('maisons.filtres.piscine')}</button>
      <button type="button" class="filtre" data-option="cheminee" aria-pressed="false">${c.t('maisons.filtres.cheminee')}</button>
    </div>
    <p class="filtres-compte" aria-live="polite" data-effet="compteur-maisons"><b data-compte>17</b> <span data-compte-mot>${c.t('maisons.filtres.maisons')}</span></p>
  </form>
  <p class="conteneur filtres-vide" data-vide hidden>${c.t('maisons.filtres.vide')} <button type="button" class="lien-fleche" data-effacer>${c.t('maisons.filtres.effacer')}</button></p>
  <div class="m-groupes" data-cartes>
    ${['mer', 'montagne', 'ailleurs'].map((d) => { const liste = M.filter((m) => m.destination === d); return html`<div class="m-groupe" data-groupe="${d}">
      <div class="conteneur m-groupe-tete">
        <h2 class="m-groupe-titre">${D(d)}</h2>
        <p class="m-groupe-lieu">${c.t(`maisons.groupe.${d}`)}</p>
        <p class="m-groupe-nombre"><b data-groupe-compte>${liste.length}</b></p>
      </div>
      <ul class="conteneur cartes rangee" data-rangee data-rangee-label="${c.s('maisons.groupe.glisser', { dest: D(d).toLowerCase() })}">
      ${liste.map((m) => html`<li class="carte-maison" data-dest="${m.destination}" data-personnes="${m.personnes ?? ''}" data-piscine="${m.piscine ? 1 : 0}" data-cheminee="${m.cheminee ? 1 : 0}">
        <a href="#${m.id}" class="carte-lien" data-ouvre-fiche="${m.id}" data-sans-transition>
          <span class="carte-cadre">${c.media({ nom: `maisons/${m.id}-1`, alt: '', classe: 'carte-media', sizes: '(max-width: 760px) 82vw, (max-width: 1100px) 50vw, 33vw' })}<span class="carte-voir" aria-hidden="true">${c.t('maisons.voirFiche')}</span></span>
          <span class="carte-dest">${m.ville}</span>
          <span class="carte-nom">${m.nom}</span>
          <span class="carte-chiffres">${picto('personnes')}<span>${chiffres(m).slice(0, 2).join(' · ')}</span></span>
          ${m.piscine || m.cheminee ? html`<span class="carte-atouts">${m.piscine ? html`<span>${picto('piscine')}${c.t('maisons.filtres.piscine')}</span>` : ''}${m.cheminee ? html`<span>${picto('cheminee')}${c.t('maisons.filtres.cheminee')}</span>` : ''}</span>` : ''}
          <span class="carte-prix" data-prix>${prixTexte(c, m)}</span>
        </a>
      </li>`)}
      </ul>
    </div>`; })}
  </div>
</section>

<section class="fiches fond-ivoire" id="fiches" aria-label="${c.s('maisons.fiches')}" data-recouvrement data-sans-effet>
  <div class="fiches-barre">
    <button type="button" class="fiches-nav" data-fiche-prec aria-label="${c.s('maisons.precedente')}">←</button>
    <button type="button" class="fiches-nav" data-fiche-suiv aria-label="${c.s('maisons.suivante')}">→</button>
    <button type="button" class="fiches-fermer" data-fiche-fermer>${c.t('commun.fermer')}</button>
  </div>
  ${M.map((m) => html`<article class="fiche" id="${m.id}" aria-labelledby="t-${m.id}">
    <div class="fiche-galerie">${[1, 2, 3, 4].map((i) => c.media({ nom: `maisons/${m.id}-${i}`, alt: c.s(`maisons.photoDe`, { nom: m.nom, n: i }), classe: `fiche-photo fiche-photo-${i}`, sizes: i === 1 ? '(max-width: 760px) 92vw, 620px' : '(max-width: 760px) 70vw, 200px' }))}</div>
    <div class="fiche-corps">
      <p class="carte-dest">${D(m.destination)} · ${m.lieu}</p>
      <h2 id="t-${m.id}">${m.nom}</h2>
      <p class="fiche-type">${m.type}</p>
      <ul class="fiche-chiffres">${chiffres(m).map((x) => html`<li>${x}</li>`)}</ul>
      <p class="fiche-prix" data-prix>${prixTexte(c, m)}${m.prix.note ? html` <span>(${m.prix.note})</span>` : ''}</p>
      <p class="fiche-accroche">${m.accroche}</p>
      <div class="fiche-colonnes">
        <div><h3>${c.t('maisons.onyTrouve')}</h3><ul class="fiche-liste">${m.points.map((p) => html`<li>${p}</li>`)}</ul></div>
        <div><h3>${c.t('maisons.conditions')}</h3><ul class="fiche-liste">${m.conditions.map((p) => html`<li>${p}</li>`)}</ul></div>
      </div>
      <p class="fiche-actions">${c.lien('contact', { params: `sujet=location&maison=${m.id}`, classe: 'bouton', texte: c.t('maisons.demander') })}</p>
    </div>
  </article>`)}
</section>

<section class="m-question" id="question">
  <div class="conteneur m-question-grille">
    <h2 data-anime="lignes">${c.t('maisons.question.titre')}</h2>
    <p data-anime>${c.t('maisons.question.texte')}</p>
    <p data-anime>${c.lien('contact', { params: 'sujet=location', classe: 'bouton', texte: c.t('maisons.question.action') })}</p>
  </div>
</section>
`;
};
