# Rapport d’audit

Projet : `lesmaisonsdesophy-maquette` · 17/12/2026 15:23:12 · 6 min · 2 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /contact,/sophy

## Résumé

- Statut : **5 échec(s)**
- Passe : `20261217-151735-rapide-cible` · version ?v=1
- Échecs : **5**
- À regarder : **11**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (12), films d’ouverture (4), films de transition (4), bords de l’écran (2), intro accélérable et passable (7), menu (1), clavier (2), liens et boutons (2), liens vers la page en cours (2), changements de hauteur (1), parcours du projet (1), fluidité (4), défilement selon l’appareil (5), mouvement (4), effets du plan (16), souris immobile (1), vitesse (2), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-150432-rapide | rapide | toutes | toutes | 14 | 7 | 1 | échecs |
| 20261217-151010-rapide-cible | rapide | /maisons | toutes | 4 | 24 | 1 | échecs |
| 20261217-151400-rapide-cible | rapide | /conciergerie | toutes | 0 | 10 | 1 | complet |
| **20261217-151735-rapide-cible** (celle-ci) | rapide | /contact,/sophy | toutes | 5 | 11 | 1 | échecs |

## Échecs

### texte sous 12 px (2)

- **texte sous 12 px** — `/contact` — div.conteneur.k-ouv-grille > div.k-photo:nth-of-type(2) > span.k-cachet.pose > span:nth-of-type(1) « LES MAISONS » — 11.5 px _(1366×768 normal, 844×390 normal)_
- **texte sous 12 px** — `/contact` — div.conteneur.k-ouv-grille > div.k-photo:nth-of-type(2) > span.k-cachet.pose > span:nth-of-type(2) « DE SOPHY » — 11.5 px _(1366×768 normal, 844×390 normal)_

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/sophy` — section#ecrire > div.conteneur.s-fin-bande > p:nth-of-type(2) > a.s-fin-mail « sophy@lesmaisonsdesophy.com » — 265 × 22 px _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/sophy` — div.conteneur.s-val-grille > div > p.s-trente:nth-of-type(1) > b « 30 » — avec div.conteneur.s-val-grille > div > p.s-trente:nth-of-type(1) > span « ANS ET PLUS À VAL D’ISÈRE » _(1366×768 normal)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/sophy` — section#ecrire.s-fin — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 4 image(s) : grok/cles-laiton, grok/linge-plie, grok/carnet-plan, grok/cle-seule (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 4 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/cles-laiton, grok/linge-plie, grok/carnet-plan, grok/cle-seule

### section sans visuel (6)

- **section sans visuel** — `/contact` — section#formulaire « VOTRE MESSAGE Choisissez votre demande : les champ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#reseaux « LES MAISONS DE SOPHY SONT AUSSI SUR INSTAGRAM ET F » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#debut « CONTACT ÉCRIVEZ À SOPHY sophy@lesmaisonsdesophy.co » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs)_
- **section sans visuel** — `/sophy` — section#parcours « TROIS TEMPS 1 LES MAISONS DE SA FAMILLE Sophy comm » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/sophy` — section#phrase « MON SERVICE EST UN GAGE DE QUALITÉ, DE SÉCURITÉ, D » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/sophy` — section#ecrire « UNE MAISON À LOUER, OU LA VÔTRE À CONFIER ? sophy@ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/sophy` — section#debut > div.conteneur.s-ouv-grille > div.s-ouv-texte > p.s-ouv-info:nth-of-type(4) « DEPUIS GENÈVE · SPÉCIALISTE DE VAL D’ISÈRE DEPUIS  » _(320×568 sansJs)_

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
- Audit rapide : étapes lourdes sur /contact, /sophy.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /contact (1366×768) : 2533 ms depuis le premier octet
- Ouverture /sophy (1366×768) : 2467 ms depuis le premier octet
- Ouverture /contact (390×844) : 2495 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /sophy (390×844) : 2486 ms depuis le premier octet
- film de l'ouverture /sophy 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 161 images d’intro, 7 de voile et 47 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /sophy : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 173, tâche la plus longue 0 ms
- Fluidité /sophy 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /sophy 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /sophy 1366×768 : 5 section(s) sur 6 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /sophy 390×844 : 5 section(s) sur 6 bougent au défilement
- Vitesse /contact : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /sophy : 0.35 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/contact,/sophy --seulement=fichiers,mesures,mouvement
```
