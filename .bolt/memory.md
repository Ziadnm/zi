# Project memory

## Product intent & audience

- **ORBIIS** — a Next.js merge game (React Three Fiber + physics): players drop balls into a play area; identical balls merge into the next larger tier.
- 7-tier ball progression (smallest → largest). Tiers 1–5 and now 6–7 all use user-uploaded ball images; tier 6 is a golden texture, tier 7 a marble texture.
- Casual game audience; core loop is click-to-drop, merge, score, restart.

## Brand personality & voice

- Vibrant, cosmic/modern aesthetic implied by the ball textures (glowing accents, cosmic gold).
- Progression framing: tier 7 positioned as a standout "master ball" achievement.

## Visual design & UX direction

- 3D scene with clickable drop interaction; all 7 balls use uploaded image textures with consistent sphere mapping, lighting, size scaling, and physics properties.
- Shared renderer applies the same texture handling, scale formula, collision radius, gravity, and bounce to every tier.
- UI includes a progression/stage panel, current score, best score, and restart control.

## Decisions, constraints & rationale

- All 7 tiers wired into merge logic, physics, score, and progression in ascending order (smallest → largest); same-tier balls merge into the next tier; dropping is click-driven.
- Replaced the earlier procedural/SVG assets for tiers 6–7 with the user-uploaded textures (superseded generated files removed), keeping gameplay behavior unchanged.
- Local launch script switched to a Webpack-compatible mode for this environment; production checks pass clean.

## Open questions & assumptions

- Assumed "ORBIIS" is the intended game name based on assistant output; not user-confirmed.
- Score rules (points per merge/tier) not specified by user; current values are implementation choices.
- Endgame/game-over conditions and tier-7 special effects (beyond glowing particles) are undefined.