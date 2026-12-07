// Écran Réglages : ouvert depuis le Profil. Export et import JSON viendront ici.
import { icons } from '../ui/icons.js';
import { APP_VERSION } from '../version.js';

export default {
  render() {
    const screen = document.createElement('section');
    screen.className = 'screen';
    screen.innerHTML = `
      <div class="nav-row">
        <a class="text-button" href="#/profil">${icons.back}<span>Profil</span></a>
      </div>
      <header class="screen-header">
        <h1 class="large-title">Réglages</h1>
      </header>
      <div class="list">
        <div class="list-row">
          <span>Version de l'appli</span>
          <span class="secondary">${APP_VERSION}</span>
        </div>
        <div class="list-row">
          <span>Export et import des données</span>
          <span class="secondary">Bientôt</span>
        </div>
      </div>`;
    return screen;
  },
};
