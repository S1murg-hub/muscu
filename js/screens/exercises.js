// Écran Exercices : la liste de la bibliothèque, triée par ordre alphabétique.
// Recherche, filtres et fiche d'un exercice viendront aux étapes suivantes.
import {
  loadLibrary, getLibrary, imageUrl, mainMuscleName, equipmentName,
} from '../data/library.js';
import { outlineIcon } from '../ui/icons.js';

// Évite qu'un caractère spécial d'un nom casse l'affichage
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[c]));

function rowHtml(exercise) {
  const nameEn = exercise.nameEn && exercise.nameEn !== exercise.nameFr
    ? `<p class="exercise-name-en footnote secondary" lang="en">${escapeHtml(exercise.nameEn)}</p>`
    : '';
  return `
    <li class="exercise-row">
      <img class="exercise-thumb" src="${imageUrl(exercise)}" alt=""
           width="64" height="64" loading="lazy" decoding="async">
      <div class="exercise-text">
        <p class="exercise-name headline">${escapeHtml(exercise.nameFr)}</p>
        ${nameEn}
        <p class="exercise-meta footnote">${escapeHtml(mainMuscleName(exercise))} · ${escapeHtml(equipmentName(exercise))}</p>
      </div>
    </li>`;
}

function fillList(body, { exercises }) {
  const count = exercises.length;
  body.innerHTML = `
    <p class="list-count footnote secondary">${count} exercice${count > 1 ? 's' : ''}</p>
    <ul class="exercise-list">${exercises.map(rowHtml).join('')}</ul>`;

  // Image absente ou illisible : on garde le carré gris, sans icône d'image cassée
  body.querySelectorAll('.exercise-thumb').forEach((img) => {
    img.addEventListener('error', () => {
      const blank = document.createElement('div');
      blank.className = 'exercise-thumb';
      img.replaceWith(blank);
    }, { once: true });
  });
}

function showError(body) {
  body.innerHTML = `
    <div class="card placeholder">
      ${outlineIcon('exercises')}
      <p class="headline">Bibliothèque introuvable</p>
      <p class="subhead secondary">Le fichier des exercices n'a pas pu être lu. Vérifie la connexion puis réessaie.</p>
      <button class="text-button" type="button">Réessayer</button>
    </div>`;
  body.querySelector('button').addEventListener('click', () => load(body));
}

function load(body) {
  loadLibrary()
    .then((library) => fillList(body, library))
    .catch((error) => {
      console.warn('Bibliothèque non chargée :', error);
      showError(body);
    });
}

export default {
  render() {
    const screen = document.createElement('section');
    screen.className = 'screen';
    screen.innerHTML = `
      <header class="screen-header">
        <h1 class="large-title">Exercices</h1>
      </header>
      <div class="exercises-body"></div>`;

    const body = screen.querySelector('.exercises-body');
    // Déjà chargée (cas habituel) : affichage immédiat, sans attente
    const library = getLibrary();
    if (library) fillList(body, library);
    else load(body);
    return screen;
  },
};
