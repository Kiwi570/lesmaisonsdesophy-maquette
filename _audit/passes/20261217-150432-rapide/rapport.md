# Rapport d’audit

Projet : `lesmaisonsdesophy-maquette` · 17/12/2026 15:08:30 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **14 échec(s)**
- Passe : `20261217-150432-rapide` · version ?v=1
- Échecs : **14**
- À regarder : **7**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (16), souris immobile (2), vitesse (1), captures (1)

## Échecs

### image de partage (10)

- **image de partage** — `conciergerie.html` — fichier introuvable : /assets/partage/conciergerie-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `en/conciergerie.html` — fichier introuvable : /assets/partage/conciergerie-en.jpg
- **image de partage** — `en/contact.html` — fichier introuvable : /assets/partage/contact-en.jpg
- **image de partage** — `en/index.html` — fichier introuvable : /assets/partage/accueil-en.jpg
- **image de partage** — `en/maisons.html` — fichier introuvable : /assets/partage/maisons-en.jpg
- **image de partage** — `en/sophy.html` — fichier introuvable : /assets/partage/sophy-en.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `maisons.html` — fichier introuvable : /assets/partage/maisons-fr.jpg
- **image de partage** — `sophy.html` — fichier introuvable : /assets/partage/sophy-fr.jpg

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — div.conteneur.sophy-grille > figure.media.sophy-portrait:nth-of-type(1) > picture > img « Portrait de Sophy Pomeranc » — sophy (3/5, faible, 37 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### texte coupé (1)

- **texte coupé** — `/` — div.f-illus.f4-navigateur > div.f4-page:nth-of-type(2) > div > b « Villa U Dolce » — coupé par div.derriere-cadre > div.feuillets:nth-of-type(2) > article.feuillet.f4:nth-of-type(5) > div.f-illus.f4-navigateur « lesmaisonsdesophy.com Villa U Dolce » _(390×844 sansJs, 320×568 sansJs)_

### contraste sur image (1)

- **contraste sur image** — `/` — section#debut > div.ouv-texte.conteneur > p.surtitre.ouv-anim:nth-of-type(1) « LOCATION SAISONNIÈRE ET CONCIERGERIE » — 3.20:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.conteneur.sophy-grille > figure.sophy-carte:nth-of-type(2) > ul.sophy-lieux > li:nth-of-type(3) « Provence et Côte d’Azur » — avec div.conteneur.sophy-grille > figure.sophy-carte:nth-of-type(2) > ul.sophy-lieux > li:nth-of-type(5) « Pays basque » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 4 image(s) : grok/cles-laiton, grok/linge-plie, grok/carnet-plan, grok/cle-seule (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 4 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/cles-laiton, grok/linge-plie, grok/carnet-plan, grok/cle-seule

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.feuillets:nth-of-type(2) > article.feuillet.feuillet--annonce:nth-of-type(1) > div.annonce-corps > p.annonce-site:nth-of-type(1) « LESMAISONSDESOPHY.COM » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — article.feuillet.f4:nth-of-type(5) > div.f-illus.f4-navigateur > div.f4-barre:nth-of-type(1) > span « lesmaisonsdesophy.com » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (1)

- **section sans visuel** — `/` — section#temoignages « ILS FONT CONFIANCE AUX MAISONS DE SOPHY En quelque » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 41 min de travail pour 80 min de budget, 10 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2791 ms depuis le premier octet
- Ouverture / (390×844) : 2706 ms depuis le premier octet
- Bords de l’écran : 49 images d’intro, 3 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 438, tâche la plus longue 64 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.59 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
