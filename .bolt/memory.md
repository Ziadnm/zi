# Project memory

## Product intent & audience

- **ORBIIS** — a Next.js merge game (React Three Fiber + physics): players drop balls into a play area; identical balls merge into the next larger tier.
- 7-tier ball progression (smallest → largest). Tiers 1–5 use user-uploaded ball images; tier 6 is a violet/magenta "pulse" design; tier 7 is a cosmic black-and-gold "master" ball.
- Casual game audience; core loop is click-to-drop, merge, score, restart.

## Brand personality & voice

- Vibrant, cosmic/modern aesthetic implied by the ball designs (glowing accents, cosmic gold).
- Progression framing: tier 7 positioned as a standout "master ball" achievement.

## Visual design & UX direction

- 3D scene with clickable drop interaction; balls use image textures for tiers 1–5 and procedurally generated (SVG-based) assets for tiers 6–7, matched to the uploaded balls' lighting/style.
- UI includes a progression/stage panel, current score, best score, and restart control.
- All 7 balls kept consistent in size, visual quality, and physics properties.

## Decisions, constraints & rationale

- Complete the 7-ball set without inventing external image URLs: tiers 6–7 use procedural/SVG artwork styled to match the uploaded textures.
- Wire all 7 tiers into merge logic, physics, score, and progression in ascending order (smallest → largest).
- Merge behavior: same-tier balls merge into the next tier; dropping is click-driven.
- Production build verified clean (no type or render errors).

## Open questions & assumptions

- Assumed "ORBIIS" is the intended game name based on assistant output; not user-confirmed.
- Score rules (points per merge/tier) not specified by user; current values are implementation choices.
- Whether tiers 6–7 should later be replaced with real uploaded textures once provided.
- Endgame/game-over conditions and tier-7 special effects (beyond glowing particles) are undefined.