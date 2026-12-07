// Écran Historique : toutes les séances passées (provisoire pour l'instant).
import { placeholderScreen } from '../ui/placeholder.js';

export default {
  render() {
    return placeholderScreen({
      title: 'Historique',
      icon: 'history',
      text: 'Toutes tes séances passées, de la plus récente à la plus ancienne.',
    });
  },
};
