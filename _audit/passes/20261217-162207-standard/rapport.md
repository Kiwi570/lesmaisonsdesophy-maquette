# Rapport d’audit

Projet : `lesmaisonsdesophy-maquette` · 17/12/2026 16:42:16 · 20 min · 11 page(s) · audit standard

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261217-162207-standard` · version ?v=1
- Échecs : **8**
- À regarder : **33**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (121), balayage (10), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens vers la page en cours (10), changements de hauteur (5), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (16), souris immobile (4), vitesse (10), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-150432-rapide | rapide | toutes | toutes | 14 | 7 | 1 | échecs |
| 20261217-151010-rapide-cible | rapide | /maisons | toutes | 4 | 24 | 1 | échecs |
| 20261217-151400-rapide-cible | rapide | /conciergerie | toutes | 0 | 10 | 1 | complet |
| 20261217-151735-rapide-cible | rapide | /contact,/sophy | toutes | 5 | 11 | 1 | échecs |
| 20261217-152504-standard | standard | toutes | toutes | 7 | 33 | 1 | échecs |
| 20261217-154717-standard | standard | toutes | toutes | 2 | 27 | 1 | échecs |
| 20261217-160735-standard-cible-partiel | standard | /,/en/maisons,/maisons | fichiers, mesures | 0 | 7 | 0 | complet |
| 20261217-160854-complet-partiel | complet | toutes | mesures, ecran | 0 | 24 | 0 | complet |
| **20261217-162207-standard** (celle-ci) | standard | toutes | toutes | 8 | 33 | 1 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.conteneur.k-ouv-bloc > p:nth-of-type(3) > a.bouton « Remplir le formulaire » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/en/contact` — section#debut > div.conteneur.k-ouv-bloc > p:nth-of-type(3) > a.bouton « Fill in the form » _(844×390 normal)_

### textes qui se chevauchent (6)

- **textes qui se chevauchent** — `/contact` — section#debut > div.conteneur.k-ouv-bloc > p.k-ouv-texte.masque-ecran-bas:nth-of-type(2) « Une maison à louer, des dates à demander, ou votre » — avec div.conteneur.k-ouv-bloc > div.k-adresse > span.k-cachet.pose > span:nth-of-type(1) « LES MAISONS » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/contact` — section#debut > div.conteneur.k-ouv-bloc > p.k-ouv-texte.masque-ecran-bas:nth-of-type(2) « Une maison à louer, des dates à demander, ou votre » — avec div.conteneur.k-ouv-bloc > div.k-adresse > span.k-cachet > span:nth-of-type(1) « LES MAISONS » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/en/contact` — section#debut > div.conteneur.k-ouv-bloc > p.k-ouv-texte.masque-ecran-bas:nth-of-type(2) « A house to rent, dates to ask for, or your home to » — avec div.conteneur.k-ouv-bloc > div.k-adresse > span.k-cachet.pose > span:nth-of-type(1) « LES MAISONS » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/en/contact` — section#debut > div.conteneur.k-ouv-bloc > p.k-ouv-texte.masque-ecran-bas:nth-of-type(2) « A house to rent, dates to ask for, or your home to » — avec div.conteneur.k-ouv-bloc > div.k-adresse > span.k-cachet.pose > b « GENEVA » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/en/contact` — section#debut > div.conteneur.k-ouv-bloc > p.k-ouv-texte.masque-ecran-bas:nth-of-type(2) « A house to rent, dates to ask for, or your home to » — avec div.conteneur.k-ouv-bloc > div.k-adresse > span.k-cachet > span:nth-of-type(1) « LES MAISONS » _(390×844 sansJs)_
- **textes qui se chevauchent** — `/en/contact` — section#debut > div.conteneur.k-ouv-bloc > p.k-ouv-texte.masque-ecran-bas:nth-of-type(2) « A house to rent, dates to ask for, or your home to » — avec div.conteneur.k-ouv-bloc > div.k-adresse > span.k-cachet > b « GENEVA » _(390×844 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (22)

- **section sans visuel** — `/` — section#temoignages « ILS FONT CONFIANCE AUX MAISONS DE SOPHY En quelque » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/conciergerie` — section#europe « DANS TOUTE L’EUROPE, ET PARFOIS AU-DELÀ Sophy gère » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/conciergerie` — section#temoignages « CE QU’EN DISENT LES PROPRIÉTAIRES En quelques mots » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/conciergerie` — section#contact « PARLEZ-MOI DE VOTRE MAISON Où elle est, comment el » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#formulaire « VOTRE MESSAGE Choisissez votre demande : les champ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#reseaux « LES MAISONS DE SOPHY SONT AUSSI SUR INSTAGRAM ET F » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en` — section#temoignages « THEY TRUST LES MAISONS DE SOPHY In a few words, th » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/conciergerie` — section#europe « ACROSS EUROPE, AND SOMETIMES BEYOND Sophy now mana » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/conciergerie` — section#temoignages « WHAT OWNERS SAY In a few words, the testimonials p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/conciergerie` — section#contact « TELL ME ABOUT YOUR HOUSE Where it is, what it is l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/contact` — section#formulaire « YOUR MESSAGE Choose your request: the fields adapt » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/contact` — section#reseaux « LES MAISONS DE SOPHY ARE ALSO ON INSTAGRAM AND FAC » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/maisons` — section#fiches « House details » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/en/maisons` — section#question « A QUESTION ABOUT A HOUSE? Availability, a shorter  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/sophy` — section#parcours « THREE CHAPTERS 1 HER FAMILY’S HOUSES Sophy starts  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/sophy` — section#phrase « MY SERVICE IS A GUARANTEE OF QUALITY, SECURITY, PE » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/sophy` — section#ecrire « A HOUSE TO RENT, OR YOURS TO ENTRUST? sophy@lesmai » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/maisons` — section#fiches « Les fiches des maisons » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 1920×1080 normal, 1366×768 normal, +2)_
- **section sans visuel** — `/maisons` — section#question « UNE QUESTION SUR UNE MAISON ? Les disponibilités,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/sophy` — section#parcours « TROIS TEMPS 1 LES MAISONS DE SA FAMILLE Sophy comm » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/sophy` — section#phrase « MON SERVICE EST UN GAGE DE QUALITÉ, DE SÉCURITÉ, D » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/sophy` — section#ecrire « UNE MAISON À LOUER, OU LA VÔTRE À CONFIER ? sophy@ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (7)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#arrivee > div.conteneur.arrivee-grille > figure.media.arrivee-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > div.conteneur.introuvable-grille > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/conciergerie` — div.conteneur.c-ouv-grille > div.c-trousseau:nth-of-type(2) > figure.media.c-cles > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/conciergerie` — li#etape-1 > figure.media.c-etape-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — section#arrivee > div.conteneur.arrivee-grille > figure.media.arrivee-media > figcaption.mention-ia « Generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/conciergerie` — div.conteneur.c-ouv-grille > div.c-trousseau:nth-of-type(2) > figure.media.c-cles > figcaption.mention-ia « Generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en/conciergerie` — li#etape-1 > figure.media.c-etape-media > figcaption.mention-ia « Generated illustration » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/conciergerie` — écran différent à la même position après rechargement (9.7 %), voir comparaisons/rechargement-conciergerie-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (6.5 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_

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
- Journal v1 : 8 étape(s) notée(s), 41 min de travail pour 80 min de budget, 11 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /conciergerie, /contact, /maisons, /sophy.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2722 ms depuis le premier octet
- Ouverture /conciergerie (1366×768) : 2571 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2502 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /maisons (1366×768) : 2538 ms depuis le premier octet
- Ouverture /sophy (1366×768) : 2518 ms depuis le premier octet
- Ouverture / (390×844) : 2662 ms depuis le premier octet
- Ouverture /conciergerie (390×844) : 2486 ms depuis le premier octet
- Ouverture /contact (390×844) : 2473 ms depuis le premier octet
- Ouverture /maisons (390×844) : 2504 ms depuis le premier octet
- Ouverture /sophy (390×844) : 2463 ms depuis le premier octet
- Bords de l’écran : 395 images d’intro, 17 de voile et 143 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /conciergerie : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /en : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/conciergerie : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/maisons : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/sophy : aucune section épinglée ou plein écran.
- Tient dans l'écran /maisons : aucune section épinglée ou plein écran.
- Tient dans l'écran /sophy : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 438, tâche la plus longue 0 ms
- Fluidité /conciergerie 1366×768 (molette) : 0 % d'images lentes sur 304, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 139, tâche la plus longue 0 ms
- Fluidité /maisons 1366×768 (molette) : 0 % d'images lentes sur 230, tâche la plus longue 0 ms
- Fluidité /sophy 1366×768 (molette) : 0 % d'images lentes sur 245, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1427, tâche la plus longue 0 ms
- Fluidité /conciergerie 390×844 (doigt) : 0 % d'images lentes sur 1420, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /maisons 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /sophy 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /conciergerie 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /maisons 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /sophy 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /conciergerie 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /maisons 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /sophy 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.66 s de calcul au chargement (téléphone ralenti).
- Vitesse /conciergerie : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /en : 0.89 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/conciergerie : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/contact : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/maisons : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/sophy : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /maisons : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /sophy : 0.35 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact,/en/contact --seulement=fichiers,mesures
```
