/* Petits dessins du métier, partagés par l'accueil (le moment) et la conciergerie :
   les documents prêts (contrat, état des lieux, réponses) et le planning du samedi au samedi. */
import { html, brut } from '../../outils/gabarit.mjs';

const coche = brut('<svg class="coche" viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
/* Paraphe dessiné (une boucle, pas une vraie signature). */
const paraphe = brut('<svg class="f5-paraphe" viewBox="0 0 120 34" aria-hidden="true"><path pathLength="1" d="M4 24 C 14 6, 22 6, 20 20 S 30 30, 38 16 S 52 4, 50 22 S 64 28, 74 14 C 80 8, 88 10, 86 20 S 100 26, 116 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');

/* Les trois documents : T(cle) donne les textes de accueil.moment. */
export const documents = (T, { classe = '' } = {}) => html`<div class="f5-docs ${classe}">
  <div class="f5-doc f5-contrat" style="--i:0"><b>${T('f5a')}</b><span></span><span></span><span class="court"></span><span></span>
    <p class="f5-signe">${paraphe}<small>${T('f5Signature')}</small></p></div>
  <div class="f5-doc f5-etat" style="--i:1"><b>${T('f5b')}</b>
    <ul>${['e1', 'e2', 'e3', 'e4'].map((k, i) => html`<li style="--j:${i}">${coche}<small>${T(k)}</small></li>`)}</ul></div>
  <div class="f5-doc f5-reponses" style="--i:2"><b>${T('f5c')}</b>
    <p class="bulle bulle--q"><small>${T('q1')}</small></p><p class="bulle bulle--r"><small>${T('r1')}</small></p></div>
</div>`;

/* Le planning : quatre semaines du samedi au samedi, chacune avec son état. */
export const planning = (T, l, { classe = '' } = {}) => {
  const jours = l === 'fr' ? ['S', 'D', 'L', 'M', 'M', 'J', 'V'] : ['S', 'S', 'M', 'T', 'W', 'T', 'F'];
  const semaines = [['loue', 'f6Loue'], ['loue', 'f6Loue'], ['proprio', 'f6Proprio'], ['libre', 'f6Libre']];
  return html`<div class="f6-mois ${classe}">
  <p class="f6-exemple">${T('f6Exemple')} · ${T('f6Legende')}</p>
  <ol class="f6-entete" aria-hidden="true">${jours.map((j) => html`<li>${j}</li>`)}</ol>
  <ol class="f6-semaines">${semaines.map(([etat, cle], i) => html`<li class="f6-semaine f6-semaine--${etat}" style="--i:${i}">
    <span class="f6-cases" aria-hidden="true">${jours.map(() => html`<i></i>`)}</span>
    <span class="f6-barre"><small>${T('f6Sem')} ${i + 1}</small> <b>${T(cle)}</b></span></li>`)}</ol>
</div>`;
};
