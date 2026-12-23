# Project memory

## Product intent & audience

- **ORBIIS** — a Next.js merge game (React Three Fiber + physics): players drop balls into a play area; identical balls merge into the next larger tier.
- 7-tier ball progression (smallest → largest); all tiers use user-uploaded ball images (tier 6 golden texture, tier 7 marble texture).
- Casual game audience; core loop is click-to-drop, merge, score, restart.
- Android packaging via Capacitor is a goal: generate a clean `android/` folder for Android Studio; final APK compilation happens on the user's machine, not in Bolt.

## Brand personality & voice

- Vibrant, cosmic/modern aesthetic implied by ball textures (glowing accents, cosmic gold).
- Tier 7 positioned as a standout "master ball" achievement.
- Themed-arena framing adds flavor variety (temple, desert, industrial, neon city).

## Visual design & UX direction

- 3D scene with clickable drop interaction; all 7 balls use uploaded image textures with consistent sphere mapping, lighting, size scaling, and physics.
- Shared renderer applies the same texture handling, scale formula, collision radius, gravity, and bounce to every tier.
- UI includes a progression/stage panel, current score, best score, restart control, and a four-arena map selector.
- Map switching changes only the surface/visual layer — ball positions, boundaries, gravity, collisions, score, and progression stay untouched; fallback styling shows when map images are absent.

## Decisions, constraints & rationale

- All 7 tiers wired into merge logic, physics, score, and progression in ascending order; same-tier balls merge into the next tier; click-driven dropping.
- Key files: tier config `components/merge-game/ball-config.ts:19-31`; texture loading/rendering `game-scene.tsx:18-35`; physics bounds, collision/merge, scoring, progression in `components/merge-game/game-shell.tsx` (bounds 10-13, 60-80; merge 90-142; score 115-118, 140-142, 188-194); map paths `map-config.ts:10-13`.
- Map selector expects exact filenames in `public/`: `ancient-temple.webp`, `desert-canyon.webp`, `industrial-foundry.webp`, `neon-metropolis.webp` — all four currently missing (would 404; also absent from exported `out/`).
- Capacitor: `capacitor.config.ts:3-7` updated with ORBIIS app name, webDir `out`; `cap:sync` script added to `package.json:10`. `npx cap add android` blocked because installed Capacitor CLI requires Node.js 24+; `android/` does not exist yet.
- Removed `ignoreBuildErrors`-style setting from `next.config.mjs`; production build now enforces TypeScript.
- `npm run typecheck` and `npm run build` pass clean. `npx next dev` invoked directly (Turbopack) fails; the project's `package.json:7` dev script already uses a Webpack-compatible mode — use project scripts.
- No APK compilation attempted in Bolt.

## Open questions & assumptions

- Confirm the four map image filenames/placement in `public/` (see exact names above); until then the selector shows fallback styling.
- Assumed "ORBIIS" is the intended game name; not user-confirmed.
- Score rules (points per merge/tier) are implementation choices, not user-specified.
- Endgame/game-over conditions and tier-7 special effects (beyond glowing particles) are undefined.
- Map theming is purely visual; no gameplay differentiation between arenas was requested or implemented.
- Android generation is pending until Node 24+ is available on the user's machine; then `npx cap add android`, `npm run cap:sync`, open `android/` in Android Studio, add missing map images, re-sync.