/* Contact : un formulaire à deux voies (je cherche une maison / je confie la mienne), prérempli par l'adresse. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-terrasse-800.webp' };

export default (c) => {
  const T = (k) => c.t(`contact.${k}`);
  const M = c.donnees.maisons;
  return html`
<section class="k-ouv" id="debut">
  <div class="conteneur k-ouv-bloc">
    <figure class="k-portrait" aria-hidden="true">
      ${c.media({ nom: 'sophy', alt: '', classe: 'k-portrait-media', sizes: '240px', cadrage: '50% 30%' })}
      <figcaption>Sophy Pomeranc · ${T('cachet.ville')}</figcaption>
    </figure>
    <div class="k-ouv-col">
    <p class="surtitre" data-anime>${T('ouv.surtitre')}</p>
    <h1 class="k-ouv-titre" data-anime="lignes">${T('ouv.titre')}</h1>
    <p data-anime class="k-ouv-texte masque-ecran-bas">${T('ouv.texte')}</p>
    <div class="k-adresse" data-iris-centre>
      <p class="k-mail" data-info-cle><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <span class="k-cachet" aria-hidden="true" data-effet="cachet"><span>${T('cachet.haut')}</span><b>${T('cachet.ville')}</b><span>${T('cachet.bas')}</span></span>
    </div>
    <p data-anime><a class="bouton" href="#formulaire" data-action-principale data-sans-transition data-survol="magnetique">${T('ouv.action')}</a></p>
    </div>
  </div>
  ${c.media({ nom: 'contact-terrasse', alt: c.s('contact.ouv.alt'), priorite: true, classe: 'k-bande', sizes: '100vw', cadrage: '50% 40%', attrs: 'data-fx="parallaxe"' })}
</section>

<section class="k-form fond-ivoire" id="formulaire">
  <div class="conteneur k-form-grille">
    <div class="k-form-tete">
      <h2 data-anime="lignes">${T('form.titre')}</h2>
      <p data-anime>${T('form.texte')}</p>
      <ul class="k-rappels" data-anime="cascade">
        <li><b>${T('form.r1')}</b><span>${T('form.r1d')}</span></li>
        <li><b>${T('form.r2')}</b><span>${T('form.r2d')}</span></li>
      </ul>
    </div>
    <form data-formulaire class="formulaire k-formulaire" action="#" novalidate>
      <fieldset class="k-voies" data-anime>
        <legend>${T('form.voie')}</legend>
        <label class="k-voie"><input type="radio" name="sujet" value="location" id="f-sujet-location" checked><span>${T('form.location')}</span></label>
        <label class="k-voie"><input type="radio" name="sujet" value="proprietaire" id="f-sujet-proprietaire"><span>${T('form.proprietaire')}</span></label>
      </fieldset>
      <div class="k-duo">
        <div class="champ"><label for="f-prenom">${T('form.prenom')}</label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="f-nom">${T('form.nom')}</label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
      </div>
      <div class="k-duo">
        <div class="champ"><label for="f-email">${T('form.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${T('form.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="k-bloc" data-voie="location">
        <div class="champ"><label for="f-maison">${T('form.maison')}</label>
          <select id="f-maison" name="maison"><option value="">${T('form.maisonAucune')}</option>${['mer', 'montagne', 'ailleurs'].map((d) => html`<optgroup label="${c.s(`maisons.dest.${d}`)}">${M.filter((m) => m.destination === d).map((m) => html`<option value="${m.id}">${m.nom}</option>`)}</optgroup>`)}</select></div>
        <div class="k-trio">
          <div class="champ"><label for="f-arrivee">${T('form.arrivee')}</label><input id="f-arrivee" name="arrivee" type="date"></div>
          <div class="champ"><label for="f-depart">${T('form.depart')}</label><input id="f-depart" name="depart" type="date"></div>
          <div class="champ"><label for="f-personnes">${T('form.personnes')}</label><input id="f-personnes" name="personnes" type="number" min="1" max="16" inputmode="numeric"></div>
        </div>
      </div>
      <div class="k-bloc" data-voie="proprietaire" hidden>
        <div class="k-duo">
          <div class="champ"><label for="f-lieu">${T('form.lieu')}</label><input id="f-lieu" name="lieu" autocomplete="address-level2"></div>
          <div class="champ"><label for="f-type">${T('form.type')}</label><select id="f-type" name="type"><option value="">—</option><option value="appartement">${T('form.appartement')}</option><option value="chalet">${T('form.chalet')}</option><option value="villa">${T('form.villa')}</option></select></div>
        </div>
      </div>
      <div class="champ"><label for="f-message">${T('form.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      <label class="k-case"><input type="checkbox" name="lettre" id="f-lettre"><span>${T('form.lettre')}</span></label>
      <p class="mention-donnees">${c.tb('contact.form.donnees')}</p>
      <button type="submit" class="bouton">${T('form.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="k-reseaux" id="reseaux">
  <div class="conteneur k-reseaux-bande">
    <p data-anime class="k-reseaux-titre">${T('reseaux.titre')}</p>
    <ul data-anime="cascade"><li><a class="bouton bouton--contour" href="${c.site.reseaux.instagram}" target="_blank" rel="noopener">Instagram</a></li><li><a class="bouton bouton--contour" href="${c.site.reseaux.facebook}" target="_blank" rel="noopener">Facebook</a></li></ul>
  </div>
</section>
`;
};
