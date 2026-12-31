// Bibliothèque d'exercices : charge data/exercises.json et data/muscles.json une seule fois,
// au démarrage de l'appli, puis les garde en mémoire pour tous les écrans.
// Ce sont des fichiers fixes de l'appli (pas des données personnelles) : rien n'est écrit ici.

const SUPPORTED_FORMAT = 1;

// Noms français du matériel (champ `equipment`)
export const EQUIPMENT_NAMES = {
  barbell: 'Barre',
  dumbbell: 'Haltères',
  cable: 'Poulie',
  machine: 'Machine',
  bodyweight: 'Poids du corps',
  kettlebell: 'Kettlebell',
  band: 'Élastique',
  'ez-bar': 'Barre EZ',
  'swiss-ball': 'Swiss ball',
  'medicine-ball': 'Médecine-ball',
  other: 'Autre',
};

let library = null;   // { exercises, muscles } une fois chargée
let loading = null;   // promesse du chargement en cours

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} : erreur ${response.status}`);
  const data = await response.json();
  if (data.formatVersion !== SUPPORTED_FORMAT) {
    throw new Error(`${url} : format ${data.formatVersion} non pris en charge`);
  }
  return data;
}

// Lance le chargement (une seule fois) et renvoie une promesse de la bibliothèque
export function loadLibrary() {
  if (!loading) {
    loading = Promise.all([
      fetchJson('data/exercises.json'),
      fetchJson('data/muscles.json'),
    ]).then(([exerciseData, muscleData]) => {
      const muscles = new Map(muscleData.muscles.map((m) => [m.id, m]));
      // Tri alphabétique français (les accents sont rangés avec leur lettre)
      const exercises = [...exerciseData.exercises]
        .sort((a, b) => a.nameFr.localeCompare(b.nameFr, 'fr', { sensitivity: 'base' }));
      library = { exercises, muscles };
      return library;
    }).catch((error) => {
      loading = null; // on pourra réessayer
      throw error;
    });
  }
  return loading;
}

// La bibliothèque si elle est déjà chargée, sinon null
export function getLibrary() {
  return library;
}

// Chemin de l'image d'un exercice : remplacer l'image = déposer un fichier du même nom
export function imageUrl(exercise) {
  return `images/exercises/${exercise.id}.jpg`;
}

// Muscle principal : celui à 100 % (le premier de la liste, sinon le plus haut pourcentage)
export function mainMuscleName(exercise) {
  const main = exercise.muscles.reduce((best, m) => (m.percent > best.percent ? m : best));
  return library?.muscles.get(main.id)?.nameFr ?? main.id;
}

export function equipmentName(exercise) {
  return EQUIPMENT_NAMES[exercise.equipment] ?? exercise.equipment;
}
