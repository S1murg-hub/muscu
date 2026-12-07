// Routeur : affiche le bon écran selon l'adresse (#/exercices, #/reglages…).
// L'adresse après « # » ne demande rien au serveur : ça marche sur GitHub Pages et hors ligne.

import exercises from './screens/exercises.js';
import programs from './screens/programs.js';
import session from './screens/session.js';
import historyScreen from './screens/history.js';
import profile from './screens/profile.js';
import settings from './screens/settings.js';

// tab : onglet mis en avant ; depth : 0 = écran d'onglet, 1 = écran ouvert par-dessus
const ROUTES = {
  exercices:  { screen: exercises, tab: 'exercices',  depth: 0 },
  programmes: { screen: programs,  tab: 'programmes', depth: 0 },
  seance:     { screen: session,   tab: 'seance',     depth: 0 },
  historique: { screen: historyScreen,   tab: 'historique', depth: 0 },
  profil:     { screen: profile,   tab: 'profil',     depth: 0 },
  reglages:   { screen: settings,  tab: 'profil',     depth: 1 },
};
const DEFAULT_ROUTE = 'exercices';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let current = null;        // route affichée
let running = [];          // animations en cours (pour pouvoir les interrompre)

function routeFromHash() {
  const name = location.hash.replace(/^#\/?/, '').split('/')[0];
  return ROUTES[name] ? name : null;
}

// Termine tout de suite les animations en cours : une nouvelle navigation n'attend jamais
function finishRunning() {
  for (const anim of running) anim.finish();
  running = [];
}

function track(anim, onDone) {
  running.push(anim);
  anim.finished.then(() => {
    running = running.filter((a) => a !== anim);
    onDone?.();
  }).catch(() => {});
}

// Écran ouvert par-dessus : il arrive par la droite
function animatePush(view) {
  const frames = reduceMotion.matches
    ? [{ opacity: 0 }, { opacity: 1 }]
    : [{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }];
  track(view.animate(frames, {
    duration: reduceMotion.matches ? 200 : 400,
    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
  }));
}

// Retour : l'écran repart par où il est entré (vers la droite), au-dessus du nouvel écran
function animatePop(view, oldNodes) {
  const layer = document.createElement('div');
  layer.className = 'view';
  layer.setAttribute('aria-hidden', 'true');
  Object.assign(layer.style, {
    position: 'fixed', inset: '0', zIndex: '5', background: 'var(--bg)',
    overflow: 'hidden', pointerEvents: 'none',
  });
  layer.append(...oldNodes);
  document.body.append(layer);

  const frames = reduceMotion.matches
    ? [{ opacity: 1 }, { opacity: 0 }]
    : [{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }];
  track(layer.animate(frames, {
    duration: reduceMotion.matches ? 200 : 350,
    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
    fill: 'forwards',
  }), () => layer.remove());
}

export function startRouter({ view, onTabChange }) {
  function show() {
    const name = routeFromHash();
    if (!name) {
      // Adresse inconnue ou vide : on remplace sans créer d'entrée d'historique
      window.history.replaceState(null, '', `#/${DEFAULT_ROUTE}`);
      return show();
    }
    if (name === current) return;

    finishRunning();
    const previous = current ? ROUTES[current] : null;
    const next = ROUTES[name];
    const oldNodes = [...view.childNodes];

    view.replaceChildren(next.screen.render());
    window.scrollTo(0, 0);
    onTabChange(next.tab);

    // Changer d'onglet : instantané, comme sur iOS. Ouvrir ou fermer un sous-écran : animé.
    if (previous && next.depth > previous.depth) animatePush(view);
    else if (previous && next.depth < previous.depth) animatePop(view, oldNodes);

    current = name;
  }

  window.addEventListener('hashchange', show);
  show();
}
