# Rapport d’audit

Projet : `lesmaisonsdesophy-maquette` · 17/12/2026 16:44:07 · 1 min · 3 page(s) · audit standard ciblé sur /,/contact,/en/contact (étapes : fichiers, mesures)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261217-164300-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **8**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (33), balayage (3)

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
| 20261217-162207-standard | standard | toutes | toutes | 8 | 33 | 1 | échecs |
| **20261217-164300-standard-cible-partiel** (celle-ci) | standard | /,/contact,/en/contact | fichiers, mesures | 0 | 8 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (5)

- **section sans visuel** — `/` — section#temoignages « ILS FONT CONFIANCE AUX MAISONS DE SOPHY En quelque » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#formulaire « VOTRE MESSAGE Choisissez votre demande : les champ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#reseaux « LES MAISONS DE SOPHY SONT AUSSI SUR INSTAGRAM ET F » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/contact` — section#formulaire « YOUR MESSAGE Choose your request: the fields adapt » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/contact` — section#reseaux « LES MAISONS DE SOPHY ARE ALSO ON INSTAGRAM AND FAC » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#arrivee > div.conteneur.arrivee-grille > figure.media.arrivee-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 41 min de travail pour 80 min de budget, 11 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 9 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /contact, /en/contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
