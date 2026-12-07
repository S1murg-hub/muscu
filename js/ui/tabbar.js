// Barre d'onglets du bas : 5 sections, un mot sous chaque icône.
import { icons } from './icons.js';

export const TABS = [
  { id: 'exercices',  label: 'Exercices',  icon: 'exercises' },
  { id: 'programmes', label: 'Programmes', icon: 'programs' },
  { id: 'seance',     label: 'Séance',     icon: 'session' },
  { id: 'historique', label: 'Historique', icon: 'history' },
  { id: 'profil',     label: 'Profil',     icon: 'profile' },
];

// Construit les onglets une seule fois au démarrage
export function createTabbar(nav) {
  nav.innerHTML = TABS.map((tab) => `
    <a class="tab" href="#/${tab.id}" data-tab="${tab.id}">
      ${icons[tab.icon]}
      <span class="tab-label">${tab.label}</span>
    </a>`).join('');
}

// Met en avant l'onglet de la section affichée
export function setActiveTab(nav, tabId) {
  for (const link of nav.querySelectorAll('.tab')) {
    if (link.dataset.tab === tabId) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}
