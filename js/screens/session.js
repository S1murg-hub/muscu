// Écran Séance : la séance en cours (provisoire pour l'instant).
import { placeholderScreen } from '../ui/placeholder.js';

export default {
  render() {
    return placeholderScreen({
      title: 'Séance',
      icon: 'session',
      text: 'Lance un programme, valide chaque série et suis ton temps de repos.',
    });
  },
};
