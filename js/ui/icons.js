// Icônes dessinées en SVG (grille 24 × 24).
// Les formes de classe "fill" se remplissent quand l'onglet est actif ;
// les traits "detail" et points "dot" passent alors dans la couleur du fond.

const svg = (body) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
  // Haltère
  exercises: svg(`
    <rect class="fill" x="2.5" y="8.5" width="3" height="7" rx="1"/>
    <rect class="fill" x="5.5" y="6.5" width="3" height="11" rx="1"/>
    <rect class="fill" x="15.5" y="6.5" width="3" height="11" rx="1"/>
    <rect class="fill" x="18.5" y="8.5" width="3" height="7" rx="1"/>
    <line x1="8.5" y1="12" x2="15.5" y2="12"/>`),

  // Planche avec une liste
  programs: svg(`
    <rect class="fill" x="4.5" y="3.5" width="15" height="17" rx="3"/>
    <line class="detail" x1="8.5" y1="9" x2="15.5" y2="9"/>
    <line class="detail" x1="8.5" y1="13" x2="15.5" y2="13"/>
    <line class="detail" x1="8.5" y1="17" x2="12.5" y2="17"/>`),

  // Chronomètre
  session: svg(`
    <circle class="fill" cx="12" cy="13.5" r="7.5"/>
    <line x1="9.5" y1="2.5" x2="14.5" y2="2.5"/>
    <line x1="12" y1="2.5" x2="12" y2="6"/>
    <line class="detail" x1="12" y1="13.5" x2="12" y2="9.5"/>`),

  // Calendrier
  history: svg(`
    <rect class="fill" x="3.5" y="5" width="17" height="15.5" rx="3"/>
    <line x1="8" y1="3" x2="8" y2="7"/>
    <line x1="16" y1="3" x2="16" y2="7"/>
    <line class="detail" x1="3.5" y1="10" x2="20.5" y2="10"/>
    <circle class="dot" cx="8" cy="14.5" r="1.1"/>
    <circle class="dot" cx="12" cy="14.5" r="1.1"/>
    <circle class="dot" cx="16" cy="14.5" r="1.1"/>`),

  // Silhouette de personne
  profile: svg(`
    <circle class="fill" cx="12" cy="8" r="4"/>
    <path class="fill" d="M4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5z"/>`),

  // Curseurs de réglage
  settings: svg(`
    <g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
      <line x1="4" y1="7" x2="20" y2="7"/>
      <line x1="4" y1="12" x2="20" y2="12"/>
      <line x1="4" y1="17" x2="20" y2="17"/>
      <circle cx="15" cy="7" r="2.2" fill="#000"/>
      <circle cx="9" cy="12" r="2.2" fill="#000"/>
      <circle cx="13" cy="17" r="2.2" fill="#000"/>
    </g>`),

  // Chevron de retour
  back: svg(`
    <path d="M15 4.5 7.5 12l7.5 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`),
};

// Icône en grand, en traits seulement (écrans vides)
export function outlineIcon(name) {
  return icons[name].replace(
    '<svg ',
    '<svg fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" '
  );
}
