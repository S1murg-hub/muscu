// Écran Profil (provisoire pour l'instant). Les Réglages s'ouvrent depuis l'icône en haut à droite.
import { placeholderScreen } from '../ui/placeholder.js';
import { icons } from '../ui/icons.js';

export default {
  render() {
    return placeholderScreen({
      title: 'Profil',
      icon: 'profile',
      text: 'Poids, taille, âge, sexe et niveau d\'activité, pour estimer ta dépense.',
      headerRight: `
        <a class="icon-button" href="#/reglages" aria-label="Réglages">${icons.settings}</a>`,
    });
  },
};
