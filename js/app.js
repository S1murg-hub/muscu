// Point de départ de l'appli : barre d'onglets, routeur, mode hors ligne.
import { createTabbar, setActiveTab } from './ui/tabbar.js';
import { startRouter } from './router.js';

const view = document.getElementById('view');
const nav = document.getElementById('tabbar');

createTabbar(nav);
startRouter({
  view,
  onTabChange: (tabId) => setActiveTab(nav, tabId),
});

// Service worker : garde tous les fichiers pour que l'appli marche sans réseau.
// Il n'est actif qu'en https (GitHub Pages) ou en local (localhost).
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.warn('Service worker non enregistré :', error);
    });
  });
}
