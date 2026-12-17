/* Page 404 : une clé seule, qui tourne. */
import { html } from '../../outils/gabarit.mjs';
export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };
export default (c) => html`
<section class="introuvable ecran" id="debut">
  <div class="conteneur introuvable-grille">
    <div>
      <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
      <p data-anime data-info-cle>${c.t('introuvable.texte')}</p>
      <p class="introuvable-actions" data-anime>${c.lien('maisons', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}${c.lien('accueil', { classe: 'lien-fleche', texte: c.t('introuvable.accueil') })}</p>
    </div>
    ${c.media({ nom: 'grok/cle-seule', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre data-effet="cle-du-404"' })}
  </div>
</section>`;
