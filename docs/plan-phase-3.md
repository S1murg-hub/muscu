# Phase 3 : la bibliothèque d'exercices

Plan validé le 9 décembre 2026. Une case cochée = étape terminée et commitée.
Une nouvelle session reprend à la première case vide.

## Avancement
- [x] 1. Plan, muscles, script et 10 exercices pilotes
- [x] 2. Les 150 exercices (les 11 autres de la liste perso en premier)
- [x] 2 bis. Muscles des 150 exercices revus (classification façon ExRx, voir « Règle des muscles »)
- [x] 3. Liste affichée dans l'onglet Exercices
- [ ] 4. Recherche
- [ ] 5. Filtres muscle et matériel
- [ ] 6. Fiche d'un exercice, paramètre dans le routeur, bouton ⓘ
- [ ] 7. Images disponibles hors ligne

Étape 1 relue et corrigée le 9 décembre 2026 (MET, règle des muscles assouplie avec `muscleNotes`, champs `setup` et `tips`).

Étape 2 faite le 9 décembre 2026, en 6 lots commités (150 exercices, 4,8 Mo d'images), en attente de relecture.
- Burpees et jumping jacks n'ont pas d'image dans Free Exercise DB : images empruntées à `Pushups` et `Star_Jump`.
- Trois étirements prévus demandaient un partenaire ou une sangle (`Overhead_Lat`, `Lying_Glute`, `Quad_Stretch`) : remplacés par `One_Arm_Against_Wall`, `Ankle_On_The_Knee`, `On_Your_Side_Quad_Stretch`.

Étape 3 faite le 31 décembre 2026 (version 0.2.0) : liste alphabétique avec vignette, nom français, nom anglais (masqué quand il est identique, ex. Burpees), muscle principal · matériel. Bibliothèque chargée au démarrage (`js/data/library.js`) et gardée hors ligne avec l'appli ; les images, elles, le seront à l'étape 7.

Étape 2 bis faite le 12 décembre 2026, en 6 lots commités. ExRx refusant la lecture automatique, la classification vient des connaissances anatomiques courantes (voir « Règle des muscles »).
- Muscle cible changé pour 16 exercices : curl marteau, curl marteau à la corde et curl inversé (biceps → avant-bras) ; tirage haut à la machine (milieu du dos → grand dorsal) ; rowing à la machine (grand dorsal → milieu du dos) ; soulevé de terre et rack pull (lombaires → fessiers) ; soulevé de terre sumo et swing kettlebell (ischio-jambiers → fessiers) ; relevé de jambes suspendu et relevé de genoux (abdos → fléchisseurs de hanche) ; étirement des fléchisseurs de hanche (quadriceps → fléchisseurs de hanche) ; montée sur marche avec genou levé (fessiers → quadriceps) ; mountain climbers (quadriceps → fléchisseurs de hanche) ; jumping jacks et corde à sauter (quadriceps → mollets).
- Décidé après relecture : lombaires gardées sur les charnières de hanche (exception de la règle) ; haut des pectoraux (40) compté pour tous les développés épaules.
- À vérifier sur exrx.net :
  - lateral-raise : trapèzes moyen et inférieur comptés en synergistes à 40 ; vérifier si ExRx les classe synergistes ou stabilisateurs.
  - hip-abduction-machine : part du grand fessier (40) en position assise, à confirmer.
  - cable-crossover : grand dorsal synergiste (40) pour la poulie haute, à confirmer.
  - chest-dip : grand dorsal et rhomboïdes en synergistes (40), à confirmer.
  - dumbbell-pullover : cible grand pectoral ou grand dorsal ? Ici grand pectoral, grand dorsal à 70.
  - face-pull : absent des pages classiques d'ExRx ; classification déduite du mouvement (deltoïde postérieur cible, bras qui plient en synergistes).
  - high-row-machine : cible grand dorsal (tirage vers le bas) ou milieu du dos ? Ici grand dorsal.
  - straight-arm-pulldown, triceps-dip : rhomboïdes/trapèze inférieur et grand dorsal en synergistes (40), à confirmer.
  - kettlebell-swing : cible grand fessier ou ischio-jambiers ? Ici grand fessier.
  - hanging-leg-raise, captains-chair-knee-raise : cible fléchisseurs de hanche (et non abdominaux), conforme à la classification type ExRx mais à vérifier ; abdos à 30.
  - side-plank : carré des lombes (lombaires 40) et moyen fessier (abducteurs 25), à confirmer.
  - ab-wheel : grand dorsal (30) et fléchisseurs de hanche (25) en stabilisateurs dynamiques, à confirmer.
  - treadmill-run, stationary-bike, elliptical, rowing-machine : pas de page ExRx pour le cardio ; classification déduite du mouvement.
  - mountain-climber : cible fléchisseurs de hanche (avant : quadriceps), déduite du mouvement.
  - jumping-jack, jump-rope : cible mollets (avant : quadriceps), déduite du mouvement.
  - burpee : pas de page ExRx ; classification déduite des trois mouvements enchaînés.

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
| Skullcrusher (barre EZ) | `EZ-Bar_Skullcrusher` | |
| Élévation latérale (haltères) | `Side_Lateral_Raise` | oui |

(21 lignes : la liste perso compte 21 exercices distincts. Escaliers compris.)

## Fichiers de données
- `tools/library-fr.json` : la liste choisie, écrite à la main. C'est **le fichier à relire et à modifier**.
- `tools/build-library.ps1` : fabrique `data/exercises.json` et les images à partir de la liste et de Free Exercise DB. Lancement :
  `powershell -ExecutionPolicy Bypass -File tools/build-library.ps1`
- `data/muscles.json` : les 21 muscles, leur groupe (pour les filtres) et leur face sur la silhouette.
- `data/exercises.json` : produit par le script, ne pas modifier à la main.

### Champs d'un exercice (`data/exercises.json`, `formatVersion: 1`)
| Champ | Contenu |
|---|---|
| `id` | identifiant fixe pour toujours (minuscules et tirets) |
| `sourceId` | identifiant dans Free Exercise DB, ou `null` |
| `nameFr`, `nameEn` | nom français, nom anglais d'origine |
| `equipment`, `category`, `level` | matériel, catégorie, niveau |
| `muscles` | liste de `id` + `percent` (1 à 100, le muscle cible à 100) |
| `measure`, `cardioUnit` | type de mesure ; `cardioUnit` seulement pour `cardio` |
| `met` | valeur MET (voir la règle des kcal) |
| `instructions` | le mouvement, 2 ou 3 phrases |
| `setup` | réglages de la machine et position de départ, 2 ou 3 phrases courtes |
| `tips` | erreurs fréquentes et sécurité, 2 ou 3 phrases courtes |

Sur la fiche (étape 6), `setup` et `tips` forment une section « Conseils », discrète mais visible.

### Règle des muscles (depuis l'étape 2 bis)
Classification à la manière d'ExRx (exrx.net) : cible, synergistes, stabilisateurs dynamiques, stabilisateurs. ExRx refusant la lecture automatique, la classification est faite à partir des connaissances anatomiques courantes, sans recopier ExRx. Free Exercise DB reste la source des identifiants, des images et du matériel.
- Cible = 100.
- Synergistes = 40 à 80 selon leur importance.
- Stabilisateurs dynamiques = 15 à 30.
- Stabilisateurs simples : ignorés, sauf les avant-bras quand la prise travaille vraiment (10 à 15).
- Exception : les lombaires sur les mouvements de charnière de hanche (soulevé de terre classique, sumo, roumain, jambes tendues, rack pull, good morning) comptent de 25 à 40 selon l'exercice. Comme les avant-bras, ce sont des stabilisateurs très chargés.
- Plusieurs muscles anatomiques rangés sous un même muscle de l'appli : on garde le rôle le plus fort.
- Étirements : la cible est le muscle étiré, les synergistes les muscles étirés en même temps.
- Cardio et exercices complets : la cible est le muscle qui fournit le plus de travail.

Correspondance avec les muscles de l'appli :
- grand pectoral (faisceaux claviculaire et sternal) → `chest` ;
- grand dorsal et grand rond → `lats` ;
- trapèze (toutes portions) → `traps` ; rhomboïdes → `rhomboids` (milieu du dos) ; dans les tirages et l'oiseau, les trapèzes moyen et inférieur rapprochent les omoplates avec les rhomboïdes → `rhomboids` ;
- érecteurs du rachis, carré des lombes → `lower-back` ;
- deltoïdes → `front-delts`, `side-delts`, `rear-delts` ; sous-épineux et petit rond → `rear-delts` ;
- biceps et brachial → `biceps` ; brachio-radial et fléchisseurs du poignet et des doigts → `forearms` ;
- grand droit → `abs` ; obliques → `obliques` ;
- grand fessier → `glutes` ; moyen et petit fessiers, tenseur du fascia lata → `abductors` ;
- psoas-iliaque, droit fémoral quand il fléchit la hanche → `hip-flexors` ;
- gastrocnémien et soléaire → `calves`.
- Petits muscles sans équivalent dans l'appli (petit pectoral, dentelé antérieur, élévateur de la scapula, coraco-brachial, sus-épineux, pectiné, sartorius, gracile, poplité…) : ignorés.
- Grand pectoral (faisceau sternal) des tractions et tirages verticaux : ignoré, rôle mineur que la convention courante ne compte pas.

Dans `tools/library-fr.json`, chaque exercice a un champ `muscleSource` : la justification courte de la classification (ex. `"cible grand dorsal ; synergistes biceps, rhomboïdes ; stabilisateur dynamique triceps"`). Il n'est pas recopié dans `data/exercises.json`. Les anciens champs `muscleNotes` et `musclesFrom` (comparaison avec Free Exercise DB) sont supprimés.

Le script vérifie qu'il y a un muscle à 100 et que `muscleSource` est rempli. Il ne compare plus avec Free Exercise DB.

### Règle des kcal (pour les phases Séance et Profil)
Toujours présentées comme des estimations. kcal = MET × poids (kg) × durée (h).
- **Musculation** : MET 3,5 (Compendium 2024, code 02054, « resistance training, multiple exercises, 8-15 reps ») appliqué à la **durée totale de la séance, repos compris**, moins la durée des exercices cardio.
- **Exercices cardio** (`measure: cardio`) : leur propre MET (escaliers : 9,3) appliqué à leur propre durée saisie.
- Le champ `met` des exercices de musculation vaut donc 3,5 pour tous, poids du corps classique compris (pompes, tractions, gainage) ; il reste par exercice pour pouvoir affiner plus tard.
- Les autres exercices gardent leur vrai MET (Compendium 2024, décidé le 9 décembre 2026) : course sur tapis 8,0 (12150), vélo d'appartement 6,8 (01200), elliptique 5,0 (02048, effort modéré), rameur 5,0 (02071, effort modéré), étirements 2,3 (02101), burpees, jumping jacks et mountain climbers 7,5 (02020, gymnastique intense), corde à sauter 11,8 (15551). La façon d'utiliser le MET des exercices `duration` et des burpees dans le calcul des kcal sera tranchée en phase Séance.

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
- Une seule image par exercice (position de départ), 600 px au plus grand côté, JPEG qualité 75 : `images/exercises/<id>.jpg`.
- Le script ne remplace **jamais** une image déjà présente (elle peut être une photo perso). Pour la refaire : supprimer le fichier puis relancer.
- Hors ligne (étape 7) : cache séparé `muscu-images-1`, rempli en arrière-plan par le service worker à partir de `data/exercises.json`.

## Écran Exercices (étapes 3 à 6)
- Liste : grand titre, recherche collée en haut (sans accents ni majuscules, nom français et anglais), pastilles Muscle et Matériel ouvrant une feuille du bas, compteur, lignes avec vignette, nom français, nom anglais en petit, muscle principal · matériel.
- Fiche `#/exercice/<id>` : grande image, noms, matériel et niveau, barres de pourcentage par muscle (gris clair), MET avec ⓘ, consignes, section « Conseils » (`setup` + `tips`).
- Fichiers : `js/data/library.js`, `js/screens/exercises.js`, `js/screens/exercise-detail.js`, `js/ui/sheet.js`, `js/ui/info.js`, `js/router.js` (paramètre d'adresse), `js/app.js` (chargement au démarrage).

## À chaque étape
`VERSION` augmentée dans `sw.js` et `js/version.js`, test sur PC avec `tools/serve.ps1`, commit, push, test sur l'iPhone (fermer complètement l'appli et la rouvrir).
