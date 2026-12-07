// Écran Programmes : la liste des programmes (provisoire pour l'instant).
import { placeholderScreen } from '../ui/placeholder.js';

export default {
  render() {
    return placeholderScreen({
      title: 'Programmes',
      icon: 'programs',
      text: 'Tes programmes (Push, Pull, Jambes…) avec séries, répétitions et charges prévues.',
    });
  },
};
