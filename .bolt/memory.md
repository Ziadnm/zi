# Project memory

## Product intent & audience

- **ORBIIS** — a Next.js merge game (React Three Fiber + physics): players drop balls into a play area; identical balls merge into the next larger tier.
- 7-tier ball progression (smallest → largest); all tiers use user-uploaded ball images (tier 6 golden texture, tier 7 marble texture).
- Casual game audience; core loop is click-to-drop, merge, score, restart.

## Brand personality & voice

- Vibrant, cosmic/modern aesthetic implied by ball textures (glowing accents, cosmic gold).
- Tier 7 positioned as a standout "master ball" achievement.
- Themed-arena framing now adds flavor variety (temple, desert, industrial, neon city).

## Visual design & UX direction

- 3D scene with clickable drop interaction; all 7 balls use uploaded image textures with consistent sphere mapping, lighting, size scaling, and physics.
- Shared renderer applies the same texture handling, scale formula, collision radius, gravity, and bounce to every tier.
- UI includes a progression/stage panel, current score, best score, restart control, and a four-arena map selector (Ancient Temple, Desert Canyon, Industrial Foundry, Neon Metropolis).
- Map switching changes only the surface/visual layer — ball positions, boundaries, gravity, collisions, score, and progression stay untouched.

## Decisions, constraints & rationale

- All 7 tiers wired into merge logic, physics, score, and progression in ascending order; same-tier balls merge into the next tier; click-driven dropping.
- Replaced earlier procedural/SVG assets for tiers 6–7 with user-uploaded textures, keeping gameplay behavior unchanged.
- Map system: selector is wired to four named map image assets expected in `public/`, with automatic detection intended and visual fallback styling when files are absent. Keeping maps as pure visual layers preserves physics stability across all arenas.
- Local launch script uses a Webpack-compatible mode for this environment; type checks and production build pass clean.

## Open questions & assumptions

- The four map image files were not found on disk at build time; the selector references exact upload names and shows fallback styling until files are present in `public/`. Confirm filenames/placement.
- Assumed "ORBIIS" is the intended game name; not user-confirmed.
- Score rules (points per merge/tier) are implementation choices, not user-specified.
- Endgame/game-over conditions and tier-7 special effects (beyond glowing particles) are undefined.
- Map theming is purely visual; no gameplay differentiation between arenas was requested or implemented.