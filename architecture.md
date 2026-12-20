# Architecture & Design

## Selected direction
**Cinematic depth editorial** — a scroll-driven world-building homepage that treats each chapter like a film shot, with typography and UI floating inside a controlled 2.5D camera.

## Design movement
Neo-futurist game key art meets editorial art direction: restrained glass surfaces, strong negative space, and turquoise light as a single signature color.

## Core principles
1. Depth is functional: each scene has distinct far, mid, and near planes.
2. Typography stays calm and legible while visuals carry the spectacle.
3. Interaction should feel like camera movement, not UI decoration.
4. The interface remains premium by limiting borders, gradients, and noise.

## Color philosophy
Obsidian black is the stage; turquoise is the brand signal and energy trace. Cool cyan is reserved for focus, active states, and horizon light so the identity stays ownable rather than rainbow-generic.

## Layout paradigm
A fixed cinematic camera sits over a tall scroll timeline. Content is positioned as chapter cards and edge labels around a shared 16:9 visual stage rather than a conventional centered grid.

## Signature elements
- H-shaped geometric corner markers and horizon ticks.
- Turquoise depth-line progress rail with chapter index.
- Glass navigation that emerges only after the cover moves.

## Interaction philosophy
Scroll advances the camera through worlds. Pointer movement creates bounded stereo separation. Buttons jump to chapters or open accessible dialogs. Reduced motion collapses the scene into a calm editorial flow.

## Typography system
Use Space Grotesk for display and interface text, with wide uppercase eyebrow labels and compact body copy. Large headlines use clamp() and are kept under 8 words per chapter.

## Brand essence
A small game studio building worlds worth exploring for players who value atmosphere and imagination. Personality: cinematic, precise, exploratory.

## Brand voice
Headlines are short, confident, and visual. CTAs are verbs, not hype. Example lines: “Enter the unknown.” “Explore the worlds in progress.”

## Brand color
Turquoise signal: #00E5C3.

## Runtime
Static Vite-style frontend served on port 3000. Scene assets are local public files. `?p=`, `?screenshot=1`, and `?reducedMotion=1` hooks are supported for deterministic review.
