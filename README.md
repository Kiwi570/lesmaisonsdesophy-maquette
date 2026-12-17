# Les Maisons de Sophy · maquette v1

Maquette du nouveau site de **Les Maisons de Sophy** (location saisonnière et conciergerie de résidences secondaires), d’après www.lesmaisonsdesophy.com.
Adresse prévue : https://lesmaisonsdesophy-maquette.vercel.app · Français et anglais.

## Pages
- **Accueil** : ouverture sur la piscine de la Villa Le Mazet ; mer, montagne, ailleurs ; le moment « Derrière l’annonce » (six feuillets qui se décollent au défilement : les six services réels de Sophy) ; Sophy ; ce qui attend à l’arrivée ; témoignages ; appel final.
- **Les maisons** : les 17 maisons du menu actuel, filtres gardés dans l’adresse (destination, personnes, piscine, cheminée), fiche complète de chaque maison dans un volet avec son propre lien (`/maisons#villa-u-dolce`), bouton « Demander mes dates » qui préremplit le contact.
- **La conciergerie** : pour les propriétaires, les six étapes, le planning, les témoignages des propriétaires.
- **Sophy** : son parcours en trois temps, Val d’Isère, sa phrase, ce qu’elle cherche dans une maison.
- **Contact** : formulaire simulé à deux voies (je cherche une maison / je confie la mienne), prérempli par l’adresse (`?sujet=location&maison=…`, `?sujet=proprietaire`).
- **404**.

## Mettre à jour
Les textes sont dans `donnees/textes/fr.json` et `en.json`, les maisons dans `donnees/maisons.json` ; `node outils/generer.mjs` régénère les pages (ne jamais modifier les pages HTML à la main). Les images passent par `plan-images.json` et le pipeline de la bibliothèque.

## À fournir par le client (à compléter)
- **Mentions légales** : raison sociale ou nom, adresse, numéro d’entreprise (SIRET ou IDE suisse), directeur de la publication : à compléter.
- **Politique de confidentialité** (RGPD et nLPD, l’activité étant gérée depuis Genève) : à compléter.
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 17 décembre 2026 sur vercel.com).
- **Assurances** et statut (agence, conciergerie, mandats) : à compléter si le client souhaite les afficher.
- **Téléphone** : aucun sur le site actuel ; la maquette n’en affiche pas.
- **Crédits** : toutes les photos sont celles du client ; une photo de La Grange du Génépy porte la mention « ©ManuReyboz » dans son nom de fichier (crédit à confirmer). Quatre images d’objets (trousseau de clés, carnet, linge plié, clé seule) ont été générées par IA : elles portent la mention « Illustration générée », **à garder sur le site final**. Aucune image générée ne montre une maison ni un lieu.

## Retiré ou remplacé faute d’information
- **Capacité** de la Villa Malmousque, de La Grange du Génépy et de La Résidence de l’Isère : non indiquée sur le site actuel, remplacée par « Capacité précisée sur demande ».
- **Disponibilités et calendriers** : absents de la maquette (le site actuel n’en publie pas de lisibles). Le planning de la conciergerie est marqué « Exemple de planning ».
- **Prix** : seuls les prix « à partir de » du site actuel sont repris ; aucune grille saisonnière.
- **Témoignages** : la maquette les présente en résumés courts, sans guillemets (les textes exacts en français n’ont pas pu être relevés). Fournir les 7 textes validés pour les reprendre tels quels.
- **Megève (L’Aigle Blanc, Rochebrune) et Courchevel (Les Écureuils)** : fiches encore en ligne mais absentes du menu actuel ; non reprises. **Majorque et Minorque**, citées sur la page Ailleurs sans fiche : non reprises.

## Photos à demander au client (originaux, sans recompression Wix)
- Portrait de Sophy en haute définition (celui du site est compressé : il reste en taille moyenne).
- Villa Cliffbird (piscine face à la mer : seulement 1 030 px de large), Villa Malmousque, Villa Bakea, Le Centre du Village (1 000 px), Le Vallon de la Face (640 px), Villa Dar Saada (900 px).
- Une photo de chaque maison en hiver ou de nuit serait un plus pour la montagne.

## Incohérences relevées sur le site actuel
- « Villa Cliffbird » et « Villa Endoume » pour la même maison ; « Bakéa » et « Bakea ».
- La Garonne : 4 adultes et 2 enfants dans les métadonnées, 6 personnes dans le texte. Les Glaciers : 110 et 119 m². Vue Panoramique : 3e et 4e étage. Mas de la Fontaine : à 1 km ou à 10 minutes du centre.
- Plusieurs vignettes de la page Mer mènent à la fiche d’une autre maison.
- Texte alternatif du logo : « logo les maions de Sophy ».

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), formulaire simulé (le brancher à un vrai envoi), mentions « à compléter » du pied de page (les remplacer par les vraies pages), exemple de planning si le client ne le souhaite pas.
- Garder : la mention « Illustration générée » sur les images créées par IA.
