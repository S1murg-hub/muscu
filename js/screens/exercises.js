// Écran Exercices : la bibliothèque (provisoire pour l'instant).
import { placeholderScreen } from '../ui/placeholder.js';

export default {
  render() {
    return placeholderScreen({
      title: 'Exercices',
      icon: 'exercises',
      text: 'La bibliothèque d\'exercices, avec recherche et filtres par muscle et par matériel.',
    });
  },
};
