import type { TileItem, TileId } from "@/shared/types";

export const initialTiles: TileItem[] = [
  {
    id: "ocean-wave",
    name: "Ocean Wave",
    collection: "Ocean Wave",
    price: 28,
    quantity: 150,
    pattern: "wave",
    color: "#344463"
  },
  {
    id: "forest-fern",
    name: "Forest Fern",
    collection: "Forest Fern",
    price: 30,
    quantity: 75,
    pattern: "fern",
    color: "#4b8b7f"
  },
  {
    id: "terracotta-dot",
    name: "Terracotta Dot",
    collection: "Terracotta Dot",
    price: 26,
    quantity: 200,
    pattern: "dot",
    color: "#c27550"
  },
  {
    id: "yellow-star",
    name: "Yellow Star",
    collection: "Yellow Star",
    price: 29,
    quantity: 50,
    pattern: "star",
    color: "#d5aa45"
  }
];

export const initialDesignGrid: Array<TileId | null> = [
  "yellow-star",
  "ocean-wave",
  "yellow-star",
  "terracotta-dot",
  null,
  null,
  "ocean-wave",
  "terracotta-dot",
  "yellow-star",
  "ocean-wave",
  null,
  null,
  "terracotta-dot",
  "forest-fern",
  "forest-fern",
  "forest-fern",
  null,
  null,
  "terracotta-dot",
  "terracotta-dot",
  "forest-fern",
  "ocean-wave",
  null,
  "ocean-wave",
  "terracotta-dot",
  "terracotta-dot",
  "ocean-wave",
  "yellow-star",
  null,
  null,
  "ocean-wave",
  "yellow-star",
  "forest-fern",
  null,
  null,
  null
];
