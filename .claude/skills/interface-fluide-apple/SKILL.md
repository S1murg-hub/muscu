---
name: "interface-fluide-apple"
description: "Rendre une mise en page, une interface ou une animation claire et fluide comme chez Apple (HIG, Liquid Glass, ressorts, gestes). À utiliser pour toute création ou retouche d'interface : page web, PWA, app, artifact, maquette, SwiftUI, CSS, animation, geste tactile, même si Apple n'est pas cité."
---

# Interface claire et fluide, façon Apple

Règles tirées des Human Interface Guidelines d'Apple et des sessions WWDC18 « Designing Fluid Interfaces » et WWDC23 « Animate with springs ». Le but : une interface où le contenu passe en premier, qui réagit dès qu'on la touche, suit le doigt et ne fait jamais attendre.

## Deux modes

- **Créer** : appliquer les règles ci-dessous dès le départ.
- **Adapter une interface existante** : lire le code ou la maquette, faire la passe de contrôle (fin du fichier), puis corriger. Donner ensuite une liste courte de ce qui a changé et pourquoi, une ligne par point. Ne pas toucher à la logique métier ni aux contenus.

Si la cible n'est pas claire (web, SwiftUI, maquette), regarder le code fourni ; le web est le cas par défaut.

## 1. Mise en page

- Le plus important en haut et à gauche. Une seule action principale par écran, deux au maximum.
- Aligner les éléments ; le retrait signifie « dépend de l'élément au-dessus ».
- Regrouper par l'espace vide d'abord, puis par un conteneur, et en dernier par un trait.
- Montrer peu, déplier le reste (menus, sections repliables, feuilles). Simple ne veut pas dire vide : garder l'utile à portée.
- Commandes et contenu sur deux couches : les barres flottent au-dessus du contenu, qui défile dessous.
- Respecter les zones sûres (encoche, barre d'accueil) et garder les commandes à la même place d'un écran à l'autre.
- Mise en page qui s'adapte à la largeur disponible, pas à l'appareil. Plus large = plus de fonctions visibles (barre latérale), jamais d'autres fonctions.

### Navigation

- Barre d'onglets en bas pour passer d'une section à l'autre (5 au plus), libellé d'un mot sous chaque icône. Jamais d'action dans la barre d'onglets, jamais d'onglet masqué ou grisé.
- Feuille (panneau qui monte du bas) pour une tâche courte : poignée visible, hauteur moyenne (≈ 50 %) et grande, fermeture par balayage vers le bas, Annuler à gauche et Terminé à droite. Une seule feuille à la fois.
- Un bouton Retour visible, même si un geste fait la même chose.

### Retours d'information

- Un état s'affiche discrètement là où il s'applique. Une alerte seulement pour une perte de données inattendue ou une information critique.
- Confirmer seulement les actions importantes. Quand une action échoue, dire pourquoi.
- Action longue : indicateur dans le bouton, libellé qui change (« Enregistrer » → « Enregistrement… »).

## 2. Texte et visuel

- Police système : `font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif;` (SwiftUI : styles `.body`, `.headline`…).
- Tailles iOS par défaut : Large Title 34/41, Title 1 28/34, Title 2 22/28, Title 3 20/25, Headline 17/22 semibold, Body 17/22, Callout 16/21, Subhead 15/20, Footnote 13/18, Caption 12/16 et 11/13 (taille/interligne en pt = px CSS). Corps à 17, rien sous 11.
- Graisses Regular à Bold ; pas de Light ni Thin pour du texte courant. Hiérarchie par la taille et la graisse, pas par la couleur seule.
- Texte en unités relatives (`rem`) pour qu'il puisse grossir jusqu'à 200 % sans casser : les éléments côte à côte passent l'un sous l'autre, rien n'est coupé.
- Contraste 4,5:1 pour le texte jusqu'à 17 px, 3:1 au-delà de 18 px ou en gras. Vérifier en clair et en sombre.
- Jamais la couleur seule pour porter un sens : ajouter une icône ou une forme.
- Couleur d'accent unique, réservée aux éléments interactifs.

### Effet verre (Liquid Glass)

- Seulement sur la couche des commandes (barres, boutons flottants), jamais sur les cartes de contenu.
- Web : `background: rgb(255 255 255 / 0.6); backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%);` avec bord fin clair. Version sombre à prévoir.
- Au-dessus d'une photo claire, ajouter un voile sombre ≈ 35 %.
- Respecter `prefers-reduced-transparency` et `prefers-contrast: more` : fond opaque.

## 3. Tactile

- Zone touchable d'au moins 44 × 44 px, même si l'icône est plus petite (agrandir la zone avec du padding). Environ 12 px d'écart entre boutons avec fond, 24 px entre boutons sans fond.
- Réaction au contact, pas au relâchement : état appuyé immédiat (légère réduction d'échelle ≈ 0,96 ou assombrissement). Validation au relâchement ; si le doigt sort de la cible, annuler.
- Web : `touch-action: manipulation` sur les boutons (supprime le délai du double-tap), `-webkit-tap-highlight-color: transparent` et un état `:active` soigné à la place.
- Glisser : démarrer après ≈ 10 px de mouvement, garder le décalage entre le doigt et l'élément (pas de recentrage), suivre 1:1, utiliser `setPointerCapture`.
- Retour pendant le geste, pas seulement à la fin.
- Gestes standard pour les actions standard (tap, balayage pour révéler ou fermer, appui long pour un menu, pincer pour zoomer). Chaque geste a un bouton équivalent.
- Indices de découverte : élément coupé au bord, poignée, points de pagination.
- Haptique (app native ou `navigator.vibrate` avec parcimonie) : court, toujours le même pour le même événement, accordé à l'animation, désactivable.

## 4. Animation

Principe : une animation est un comportement qui répond au doigt, pas une courbe qu'on lance et qu'on attend.

1. **Interruptible toujours.** On peut rattraper un élément en mouvement et le renvoyer ailleurs. Jamais de blocage de l'interface pendant une animation.
2. **Ressort plutôt que courbe.** Un ressort part de la vitesse actuelle : il prend le relais du doigt sans saut et repart en douceur si on change la cible.
3. **Sans rebond par défaut.** Rebond seulement après un geste lancé dans le sens du mouvement (fermer une feuille d'un balayage : bounce ≈ 0,15 ; ouvrir d'un tap : 0).
4. **Réglage** : choisir la durée (rythme), puis le rebond (caractère). bounce 0 = doux ; 0,15 = vif ; 0,3 = rebond visible ; au-delà de 0,4 = trop.
5. **Cohérence spatiale** : un élément ressort par où il est entré ; une vue ouverte vers le haut se ferme vers le bas.
6. **Projection d'élan** : un élément lâché avec de la vitesse va vers la cible la plus proche de là où il irait, pas de là où il est.
7. **Effet élastique** aux limites au lieu d'un arrêt sec.
8. **Sobriété** : pas d'animation ajoutée sur les actions très fréquentes ; retours animés courts et précis ; jamais d'information portée par le seul mouvement.
9. **Performance** : animer seulement `transform` et `opacity` pour tenir 60 i/s ; `will-change` seulement pendant le geste.

### Repères de valeurs

| Cas | Durée | bounce |
| --- | --- | --- |
| Changement d'état (bouton, interrupteur) | 0,25–0,3 s | 0 |
| Apparition d'une vue, d'une feuille | 0,35–0,5 s | 0 |
| Fin d'un geste lancé (feuille, carte) | 0,3–0,4 s | 0,1–0,2 |
| Déplacement d'un élément lâché vers un coin | 0,4 s | 0 |

CSS sans geste (transition simple), approximation d'un ressort sans rebond : `transition: transform .35s cubic-bezier(.25, 1, .5, 1), opacity .25s ease-out;`

SwiftUI : `withAnimation(.spring(duration: 0.4, bounce: 0))`, `.snappy`, `.smooth`, `.bouncy`. UIKit : `UIView.animate(duration:bounce:)`.

### Ressort pour le web (JS)

Conversion Apple (masse 1) : raideur k = (2π / durée)² ; amortissement c = 4π (1 − bounce) / durée.

```js
function spring({ from, to, velocity = 0, duration = 0.4, bounce = 0, onUpdate, onDone }) {
  const k = (2 * Math.PI / duration) ** 2;
  const c = 4 * Math.PI * (1 - bounce) / duration;
  let x = from, v = velocity, last = performance.now(), id;
  const step = (now) => {
    const dt = Math.min((now - last) / 1000, 1 / 30); last = now;
    for (let i = 0; i < 4; i++) { const h = dt / 4; v += (-k * (x - to) - c * v) * h; x += v * h; }
    if (Math.abs(x - to) < 0.1 && Math.abs(v) < 1) { onUpdate(to); onDone?.(); return; }
    onUpdate(x); id = requestAnimationFrame(step);
  };
  id = requestAnimationFrame(step);
  return { stop() { cancelAnimationFrame(id); return { value: x, velocity: v }; } };
}
```

Interrompre : `const s = anim.stop(); anim = spring({ from: s.value, velocity: s.velocity, to: nouvelleCible, ... })`.

Vitesse du doigt au lâcher : garder les points des 100 dernières ms et diviser la distance par le temps (px/s), pas seulement le dernier déplacement.

Projection (taux 0,998 normal, 0,99 rapide) et effet élastique (formules courantes, non publiées telles quelles par Apple) :

```js
const project = (v, d = 0.998) => (v / 1000) * d / (1 - d);           // distance supplémentaire en px
const rubber = (offset, dim, c = 0.55) => (1 - 1 / (Math.abs(offset) * c / dim + 1)) * dim * Math.sign(offset);
```

## 5. Accessibilité du mouvement

Avec `@media (prefers-reduced-motion: reduce)` (SwiftUI : `accessibilityReduceMotion`) :
- supprimer le rebond, remplacer les déplacements et zooms par des fondus courts ;
- garder ce qui suit directement le doigt ;
- pas de flou animé, pas de profondeur animée, rien qui clignote.

## Passe de contrôle

Avant de livrer, vérifier chaque point et corriger ce qui manque :

1. Une action principale par écran, hiérarchie lisible en 2 secondes.
2. Zones touchables ≥ 44 px, état appuyé immédiat, pas de délai au tap.
3. Texte système, corps 17 px, contraste 4,5:1, agrandissable.
4. Couche commandes / couche contenu distinctes ; verre seulement sur les commandes.
5. Toutes les animations interruptibles, en ressort, sans rebond sauf après un geste lancé.
6. Les éléments glissés suivent le doigt 1:1 et héritent de sa vitesse au lâcher.
7. Seuls `transform` et `opacity` sont animés.
8. `prefers-reduced-motion` et `prefers-reduced-transparency` gérés.
9. Zones sûres respectées (`viewport-fit=cover` + `env(safe-area-inset-*)`).
10. Chaque geste a un équivalent bouton ; mode sombre vérifié.

Sources : HIG (design principles, layout, materials, typography, buttons, gestures, motion, feedback, tab bars, sheets, accessibility), WWDC18 803, WWDC23 10158.