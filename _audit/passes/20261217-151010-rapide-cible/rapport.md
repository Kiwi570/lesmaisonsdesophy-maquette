# Rapport d’audit

Projet : `lesmaisonsdesophy-maquette` · 17/12/2026 15:13:41 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /maisons

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261217-151010-rapide-cible` · version ?v=1
- Échecs : **4**
- À regarder : **24**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), parcours du projet (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (16), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-150432-rapide | rapide | toutes | toutes | 14 | 7 | 1 | échecs |
| **20261217-151010-rapide-cible** (celle-ci) | rapide | /maisons | toutes | 4 | 24 | 1 | échecs |

## Échecs

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/maisons` — div.conteneur.m-ouv-grille > div.m-eventail.distribue:nth-of-type(2) > div.m-carte:nth-of-type(2) > span « À LA MONTAGNE » — avec div.conteneur.m-ouv-grille > div.m-eventail.distribue:nth-of-type(2) > div.m-carte:nth-of-type(3) > span « AILLEURS » _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/maisons` — div.conteneur.m-ouv-grille > div.m-eventail:nth-of-type(2) > div.m-carte:nth-of-type(2) > span « À LA MONTAGNE » — avec div.conteneur.m-ouv-grille > div.m-eventail:nth-of-type(2) > div.m-carte:nth-of-type(3) > span « AILLEURS » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/maisons` — div.conteneur.m-ouv-grille > div.m-eventail:nth-of-type(2) > div.m-carte:nth-of-type(1) > span « À LA MER » — avec div.conteneur.m-ouv-grille > div.m-eventail:nth-of-type(2) > div.m-carte:nth-of-type(2) > span « À LA MONTAGNE » _(320×568 sansJs)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/maisons` — section#fiches.fiches.fond-ivoire — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 4 image(s) : grok/cles-laiton, grok/linge-plie, grok/carnet-plan, grok/cle-seule (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 4 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/cles-laiton, grok/linge-plie, grok/carnet-plan, grok/cle-seule

### texte de contenu sous 13 px (ordinateur) (17)

- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(1) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MER · MARSEILLE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(2) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MER · MARSEILLE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(3) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MER · SIX-FOURS-LES-PLAGES » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(4) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MER · BIARRITZ » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(5) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MER · SAINT-TROPEZ » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(6) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MER · PORTO-VECCHIO » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(7) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(8) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(9) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(10) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(11) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(12) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(13) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(14) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(15) > a.carte-lien > span.carte-dest:nth-of-type(1) « À LA MONTAGNE · VAL D’ISÈRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(16) > a.carte-lien > span.carte-dest:nth-of-type(1) « AILLEURS · MARRAKECH » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/maisons` — ul.conteneur.cartes > li.carte-maison:nth-of-type(17) > a.carte-lien > span.carte-dest:nth-of-type(1) « AILLEURS · SAINT-RÉMY-DE-PROVENCE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (2)

- **section sans visuel** — `/maisons` — section#fiches « Les fiches des maisons » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **section sans visuel** — `/maisons` — section#question « UNE QUESTION SUR UNE MAISON ? Les disponibilités,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/maisons` — section#debut > div.conteneur.m-ouv-grille > div.m-ouv-texte:nth-of-type(1) > p.m-ouv-info:nth-of-type(4) « À LA NUIT OU À LA SEMAINE, SELON LA MAISON » _(320×568 sansJs)_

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
- Audit rapide : étapes lourdes sur /maisons.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /maisons (1366×768) : 2619 ms depuis le premier octet
- Ouverture /maisons (390×844) : 2504 ms depuis le premier octet
- Bords de l’écran : 74 images d’intro, 2 de voile et 33 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Tient dans l'écran /maisons : aucune section épinglée ou plein écran.
- Fluidité /maisons 1366×768 (molette) : 0 % d'images lentes sur 233, tâche la plus longue 0 ms
- Fluidité /maisons 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- mouvement /maisons 1366×768 : 3 section(s) sur 4 bougent au défilement
- mouvement /maisons 390×844 : 3 section(s) sur 4 bougent au défilement
- Vitesse /maisons : 0.55 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/maisons --seulement=fichiers,mesures,mouvement
```
