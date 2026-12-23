export type MapDefinition = {
  id: string
  name: string
  subtitle: string
  asset: string
  accent: string
}

export const MAPS: MapDefinition[] = [
  { id: "ancient-temple", name: "Ancient Temple", subtitle: "Jungle ruins", asset: "/ancient-temple.webp", accent: "#a7e9c1" },
  { id: "desert-canyon", name: "Desert Canyon", subtitle: "Red rock pass", asset: "/desert-canyon.webp", accent: "#ffb36f" },
  { id: "industrial-foundry", name: "Industrial Foundry", subtitle: "Molten sector", asset: "/industrial-foundry.webp", accent: "#ff9e62" },
  { id: "neon-metropolis", name: "Neon Metropolis", subtitle: "After-dark circuit", asset: "/neon-metropolis.webp", accent: "#76c7f2" },
]
