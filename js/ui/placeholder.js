// Écran provisoire « Bientôt disponible », utilisé tant qu'une section n'est pas codée.
import { outlineIcon } from './icons.js';

export function placeholderScreen({ title, icon, text, headerRight = '' }) {
  const screen = document.createElement('section');
  screen.className = 'screen';
  screen.innerHTML = `
    <header class="screen-header">
      <h1 class="large-title">${title}</h1>
      ${headerRight}
    </header>
    <div class="card placeholder">
      ${outlineIcon(icon)}
      <p class="headline">Bientôt disponible</p>
      <p class="subhead secondary">${text}</p>
    </div>`;
  return screen;
}
