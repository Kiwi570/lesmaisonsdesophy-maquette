# Rapport d’audit

Projet : `lesmaisonsdesophy-maquette` · 17/12/2026 15:17:32 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /conciergerie

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261217-151400-rapide-cible` · version ?v=1
- Échecs : **0**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), parcours du projet (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (16), souris immobile (1), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-150432-rapide | rapide | toutes | toutes | 14 | 7 | 1 | échecs |
| 20261217-151010-rapide-cible | rapide | /maisons | toutes | 4 | 24 | 1 | échecs |
| **20261217-151400-rapide-cible** (celle-ci) | rapide | /conciergerie | toutes | 0 | 10 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 4 image(s) : grok/cles-laiton, grok/linge-plie, grok/carnet-plan, grok/cle-seule (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 4 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/cles-laiton, grok/linge-plie, grok/carnet-plan, grok/cle-seule

### section sans visuel (3)

- **section sans visuel** — `/conciergerie` — section#europe « DANS TOUTE L’EUROPE, ET PARFOIS AU-DELÀ Sophy gère » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/conciergerie` — section#temoignages « CE QU’EN DISENT LES PROPRIÉTAIRES En quelques mots » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/conciergerie` — section#contact « PARLEZ-MOI DE VOTRE MAISON Où elle est, comment el » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/conciergerie` — div.conteneur.c-ouv-grille > div.c-trousseau:nth-of-type(2) > figure.media.c-cles > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/conciergerie` — li#etape-1 > figure.media.c-etape-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/conciergerie` — écran différent à la même position après rechargement (11.0 %), voir comparaisons/rechargement-conciergerie-*.png _(1366×768)_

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
- Audit rapide : étapes lourdes sur /conciergerie.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /conciergerie (1366×768) : 2537 ms depuis le premier octet
- Ouverture /conciergerie (390×844) : 2492 ms depuis le premier octet
- Bords de l’écran : 64 images d’intro, 3 de voile et 23 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Tient dans l'écran /conciergerie : aucune section épinglée ou plein écran.
- Fluidité /conciergerie 1366×768 (molette) : 0 % d'images lentes sur 295, tâche la plus longue 0 ms
- Fluidité /conciergerie 390×844 (doigt) : 0 % d'images lentes sur 1412, tâche la plus longue 0 ms
- mouvement /conciergerie 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /conciergerie 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse /conciergerie : 0.44 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
