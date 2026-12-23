export type BallKind = {
  level: number
  name: string
  shortName: string
  asset: string
  color: string
  score: number
}

export type BallState = {
  id: number
  level: number
  x: number
  y: number
  vx: number
  vy: number
}

export const BALLS: BallKind[] = [
  { level: 0, name: "Carbon Seed", shortName: "Carbon", asset: "/carbon-fiber.webp", color: "#bdc4bf", score: 10 },
  { level: 1, name: "Chrome Matrix", shortName: "Matrix", asset: "/chrome-matrix.webp", color: "#9dffbc", score: 25 },
  { level: 2, name: "Nebula Core", shortName: "Nebula", asset: "/cosmic-nebula.webp", color: "#d18cff", score: 50 },
  { level: 3, name: "Cyber Circuit", shortName: "Circuit", asset: "/cyber-neon.webp", color: "#66e8f4", score: 100 },
  { level: 4, name: "Fireball", shortName: "Fireball", asset: "/fireball.webp", color: "#ff9e62", score: 200 },
  { level: 5, name: "Golden Royale", shortName: "Gold", asset: "/golden-royale.webp", color: "#f3c77b", score: 400 },
  { level: 6, name: "Marble Stone", shortName: "Marble", asset: "/marble-stone.webp", color: "#9ce7bc", score: 800 },
]

export const MAX_LEVEL = BALLS.length - 1
export const STARTING_LEVELS = [0, 0, 1, 0, 1, 2]
export const radiusForLevel = (level: number) => 0.36 + level * 0.105
