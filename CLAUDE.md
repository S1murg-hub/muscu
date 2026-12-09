# μScu : règles du projet

## Le projet
μScu est mon appli personnelle de suivi d'entraînement (muscu, poids du corps, course à pied), pour un seul utilisateur, sur iPhone 13. Pas de pub, pas d'abonnement, toutes les fonctions accessibles.

Je débute en code. Explique ce que tu fais en phrases simples, en français, et dis-moi à chaque fois comment tester le changement sur mon iPhone.

## Technique
- PWA installée sur l'écran d'accueil de l'iPhone (Safari), hébergée sur GitHub Pages : s1murg-hub.github.io/muscu
- HTML, CSS et JavaScript simples (modules ES), sans framework ni étape de compilation.
- Une bibliothèque externe seulement si elle fait gagner beaucoup de travail. Dans ce cas, copie-la dans le projet (pas de lien vers un CDN).
- L'appli fonctionne entièrement hors ligne (service worker).
- Code organisé par fonctionnalité : un fichier par écran ou module. Noms de variables en anglais, commentaires en français.

## Données : la règle la plus importante
- Stockage dans IndexedDB.
- L'historique des séances ne doit JAMAIS être perdu lors d'une mise à jour.
- Le format des données porte un numéro de version. Tout changement de format passe par une migration automatique qui convertit les anciennes données. Pas de migration, pas de changement de format.
- Export et import de toutes les données en JSON, depuis les réglages.
- Avant tout changement qui touche aux données, explique-moi le risque et attends mon accord.

## Exercices
- Base de départ : Free Exercise DB (github.com/yuhonas/free-exercise-db, domaine public) pour la liste, les noms et les muscles.
- Chaque exercice a : un nom en français, le nom anglais d'origine (affiché en petit, c'est celui qu'on entend en salle), une image, le matériel, les muscles travaillés avec un pourcentage de sollicitation estimé, une valeur MET (Compendium of Physical Activities).
- Les muscles sont obligatoires pour tout exercice, y compris ceux que j'ajoute : quand je crée ou modifie un exercice, je choisis le ou les muscles dans une liste et je règle leur pourcentage.
- Je peux ajouter mes propres exercices avec une photo prise sur mon téléphone, et modifier ceux qui existent.
- Les muscles et leurs pourcentages serviront plus tard à générer des séances de substitution : stocke-les proprement dès le départ.

## Images des exercices
- Les images de départ sont provisoires (celles de Free Exercise DB). Elles seront remplacées plus tard par des images d'un style unique.
- Chaque image est un fichier rangé dans `images/exercises/`, nommé d'après l'identifiant de l'exercice (ex. `lat-pulldown.jpg`, JPEG, 600 px au plus grand côté). Remplacer une image = déposer un fichier du même nom, sans toucher au code.
- Un fichier `CREDITS.md` liste la source et la licence de chaque lot d'images.

## Fonctions de la V1
1. Bibliothèque d'exercices : recherche par nom, filtres par muscle et par matériel, image bien visible.
2. Programmes : je crée plusieurs programmes (ex. Push, Pull, Jambes), enregistrés et réutilisables. Pour chaque exercice : séries, répétitions et charge prévues.
3. Séance : je lance un programme et je valide chaque série avec les répétitions et la charge réelles, préremplies avec celles de la séance précédente.
4. Minuteur de repos : réglé au lancement de la séance, modifiable à tout moment pendant la séance. Son et signal visuel bien visible à la fin (Safari sur iPhone ne permet pas la vibration depuis une appli web). Écran maintenu allumé pendant la séance.
5. Historique de toutes les séances.
6. Profil : poids, taille, âge, sexe, niveau d'activité.
   - kcal = MET × poids (kg) × durée (h). Musculation : MET 3,5 (Compendium 02054) sur la durée totale de la séance, repos compris. Exercices cardio : leur propre MET sur leur propre durée (règle détaillée dans `docs/plan-phase-3.md`)
   - dépense journalière = métabolisme de base (Mifflin-St Jeor) × facteur d'activité
   - toujours préciser que ce sont des estimations
7. Réglages : export et import JSON.
8. Silhouette des muscles (face et dos), en dernier dans la V1 :
   - chaque muscle est coloré selon un dégradé continu, du blanc (non travaillé) au rouge foncé (le plus travaillé)
   - sur la fiche d'un exercice : la couleur suit le pourcentage de sollicitation de chaque muscle
   - sur le bilan d'un programme ou d'une séance : la couleur suit le cumul séries × pourcentage, ramené au muscle le plus sollicité (qui prend le rouge le plus foncé)
   - la silhouette provient d'un dessin sous licence libre ; sa licence est notée dans `CREDITS.md`

## Précisions pour les phases à venir
Ne pas coder avant la phase concernée, mais en tenir compte dès maintenant (format des données, écrans).

### Phase 5 : séance
- Chaque exercice d'un programme a une fourchette de répétitions cible : 7-12 par défaut, réglable par exercice dans le programme.
- Conseil de charge : après la saisie d'une série normale, un conseil discret et non bloquant s'affiche. En dessous du minimum de la fourchette : alléger. Au-dessus du maximum : augmenter.
- Le conseil de charge se désactive dans les Réglages (activé par défaut).
- Chaque série a un type : normale, échauffement ou test de max. Seules les séries normales déclenchent le conseil de charge.
- Records personnels détectés automatiquement après chaque séance, par exercice : meilleure charge, meilleure 1RM estimée, meilleur volume. Affichés avec un badge discret.
- 1RM estimée avec la formule d'Epley (charge × (1 + répétitions / 30)), seulement pour les séries de 1 à 10 répétitions.
- Bouton ⓘ pour expliquer PR (record personnel) et 1RM.

### Phase 9 : silhouette
- En plus des muscles, la silhouette contient des zones d'articulations : cou, épaules, coudes, poignets, bas du dos, hanches, genoux, chevilles. Elles servent au journal des douleurs.

### Phase 10, après la V1 : journal des douleurs
- Pendant ou après une séance, noter une douleur : zone du corps, intensité de 1 à 10, exercice concerné, note libre.
- Historique des douleurs, silhouette en dégradé des zones douloureuses (couleur à choisir : le rouge est réservé à la silhouette des muscles), liste des exercices qui font mal et à quel endroit.
- Pistes de causes et astuces générales, affichées seulement si on le demande, toujours avec le conseil de consulter un professionnel si la douleur est vive ou persiste.

## Plus tard
Ne pas coder avant que je le demande, mais ne rien faire qui les empêche :
- choix homme ou femme dans les réglages, pour la silhouette et les images d'exercices
- courbes de progression : poids corporel, charge par exercice, fréquence des séances (semaine, mois, an)
- course à pied : import des sorties (fichiers GPX ou FIT exportés de Strava)
- programmes au poids du corps pour les vacances
- séance de substitution : à partir des muscles et des pourcentages d'une séance de salle, proposer un équivalent avec le matériel disponible

## Design
- Suis le skill `interface-fluide-apple` (dans `.claude/skills/`) pour chaque écran, chaque animation et chaque geste.
- Thème sombre, épuré, aéré, entre sport et sobre. Inspirations : Gymbook, Hevy.
- Couleur d'accent : violet, réservé aux éléments interactifs. Le rouge est réservé à la silhouette des muscles et n'est utilisé nulle part ailleurs.
- Chaque écran se comprend en un coup d'œil : très visuel, jamais surchargé.
- Pensé pour une utilisation à une main en salle : gros boutons, le moins de clics possible pour noter une série.
- Chaque chiffre ou terme technique (MET, kcal, volume, 1RM…) a un bouton ⓘ qui l'explique en une ou deux phrases simples.
- Interface en français, unités en kg et km.

## Méthode de travail
- Une fonctionnalité à la fois. Avant de la coder, propose un plan court et attends mon accord.
- Après chaque fonctionnalité qui marche : commit Git avec un message clair en français.
- Si une de mes demandes risque de casser quelque chose ou va contre ces règles, dis-le avant d'agir.
