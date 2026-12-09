# Phase 3 : la bibliothèque d'exercices

Plan validé le 9 décembre 2026. Une case cochée = étape terminée et commitée.
Une nouvelle session reprend à la première case vide.

## Avancement
- [x] 1. Plan, muscles, script et 10 exercices pilotes
- [ ] 2. Les 150 exercices (les 12 autres de la liste perso en premier)
- [ ] 3. Liste affichée dans l'onglet Exercices
- [ ] 4. Recherche
- [ ] 5. Filtres muscle et matériel
- [ ] 6. Fiche d'un exercice, paramètre dans le routeur, bouton ⓘ
- [ ] 7. Images disponibles hors ligne

**Après l'étape 1 : attendre la relecture des 10 pilotes avant l'étape 2.**

## Contexte
La bibliothèque de départ est un fichier fixe de l'appli (`data/exercises.json`), pas une donnée personnelle : rien n'est stocké dans IndexedDB dans cette phase. Créer ou modifier un exercice avec une photo viendra dans une phase suivante, après la mise en place du format versionné des données personnelles.

## Nombre d'exercices : 150
Free Exercise DB en contient 880, avec beaucoup de doublons et d'exercices rares. 150 permettent de soigner chaque nom, chaque pourcentage et chaque MET, se parcourent bien au pouce, et pèsent 4 à 5 Mo d'images.
Répartition visée : pectoraux 15, dos 20, épaules 15, bras 20, jambes et fessiers 30, abdos et gainage 15, poids du corps (vacances) 20, cardio en salle 5, étirements 10.

## Les 22 exercices des routines actuelles (prioritaires)
Identifiants vérifiés sur le fichier source complet (880 exercices).

| Exercice | Identifiant Free Exercise DB | Pilote |
|---|---|---|
| Extension jambes (machine) | `Leg_Extensions` | oui |
| Leg curl allongé (machine) | `Lying_Leg_Curls` | |
| Presse à cuisses | `Leg_Press` | oui |
| Hack squat (machine) | `Hack_Squat` | |
| Adduction hanche (machine) | `Thigh_Adductor` | |
| Abduction hanche (machine) | `Thigh_Abductor` | |
| Extension mollets debout (Smith) | `Smith_Machine_Calf_Raise` | |
| Escaliers (stair climber) | `Stairmaster` | oui |
| Rowing poulie assis prise en V | `Seated_Cable_Rows` | oui |
| Tirage poitrine (poulie) | `Wide-Grip_Lat_Pulldown` | oui |
| Extension dos (hyperextension lestée) | `Hyperextensions_Back_Extensions` | |
| Traction assistée (machine) | **absent** (image provisoire : `Band_Assisted_Pull-Up`) | oui |
| Curl biceps (poulie) | `Standing_Biceps_Cable_Curl` | |
| Curl marteau (haltères) | `Hammer_Curls` | oui |
| Développé épaules (haltères) | `Seated_Dumbbell_Press` | |
| Écartés poulie | `Cable_Crossover` | |
| Extension triceps poulie haute | `Triceps_Pushdown` | oui |
| Développé couché incliné (haltères) | `Incline_Dumbbell_Press` | oui |
| Extension triceps au-dessus de la tête (poulie) | `Cable_Rope_Overhead_Triceps_Extension` | |
| Skullcrusher (barre) | `EZ-Bar_Skullcrusher` (barre EZ) ou `Lying_Triceps_Press` | |
| Élévation latérale (haltères) | `Side_Lateral_Raise` | oui |

(21 lignes : la liste perso compte 21 exercices distincts. Escaliers compris.)

## Fichiers de données
- `tools/library-fr.json` : la liste choisie, écrite à la main. C'est **le fichier à relire et à modifier**.
- `tools/build-library.ps1` : fabrique `data/exercises.json` et les images à partir de la liste et de Free Exercise DB. Lancement :
  `powershell -ExecutionPolicy Bypass -File tools/build-library.ps1`
- `data/muscles.json` : les 20 muscles, leur groupe (pour les filtres) et leur face sur la silhouette.
- `data/exercises.json` : produit par le script, ne pas modifier à la main.

### Champs d'un exercice (`data/exercises.json`, `formatVersion: 1`)
`id` (fixe pour toujours), `sourceId` (ou `null`), `nameFr`, `nameEn`, `equipment`, `category`, `level`, `muscles` (`id` + `percent` de 1 à 100, le principal à 100), `measure`, `cardioUnit` (seulement pour `cardio`), `met`, `instructions`.

### Types de mesure (`measure`)
| Valeur | Cases de la séance |
|---|---|
| `weight_reps` | charge × répétitions |
| `added_weight_reps` | charge ajoutée × répétitions |
| `assisted_reps` | assistance × répétitions |
| `cardio` | durée + distance (`cardioUnit: "km"`) ou marches (`cardioUnit: "steps"`) |
| `duration` | durée seule |

### Matériel (`equipment`)
`barbell` barre, `dumbbell` haltères, `cable` poulie, `machine` machine, `bodyweight` poids du corps, `kettlebell` kettlebell, `band` élastique, `ez-bar` barre EZ, `swiss-ball` swiss ball, `medicine-ball` médecine-ball, `other` autre.

## Images
- Une seule image par exercice (position de départ), 600 px de large, JPEG qualité 75 : `images/exercises/<id>.jpg`.
- Le script ne remplace **jamais** une image déjà présente (elle peut être une photo perso). Pour la refaire : supprimer le fichier puis relancer.
- Hors ligne (étape 7) : cache séparé `muscu-images-1`, rempli en arrière-plan par le service worker à partir de `data/exercises.json`.

## Écran Exercices (étapes 3 à 6)
- Liste : grand titre, recherche collée en haut (sans accents ni majuscules, nom français et anglais), pastilles Muscle et Matériel ouvrant une feuille du bas, compteur, lignes avec vignette, nom français, nom anglais en petit, muscle principal · matériel.
- Fiche `#/exercice/<id>` : grande image, noms, matériel et niveau, barres de pourcentage par muscle (gris clair), MET avec ⓘ, consignes.
- Fichiers : `js/data/library.js`, `js/screens/exercises.js`, `js/screens/exercise-detail.js`, `js/ui/sheet.js`, `js/ui/info.js`, `js/router.js` (paramètre d'adresse), `js/app.js` (chargement au démarrage).

## À chaque étape
`VERSION` augmentée dans `sw.js` et `js/version.js`, test sur PC avec `tools/serve.ps1`, commit, push, test sur l'iPhone (fermer complètement l'appli et la rouvrir).
