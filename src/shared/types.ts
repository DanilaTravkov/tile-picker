export type TileId = "ocean-wave" | "forest-fern" | "terracotta-dot" | "yellow-star";

export type TilePattern = "wave" | "fern" | "dot" | "star";

export interface TileItem {
  id: TileId;
  name: string;
  collection: string;
  price: number;
  quantity: number;
  pattern: TilePattern;
  color: string;
}

export type PaymentMethod = "card" | "paypal" | "apple-pay" | "bank-transfer";

export type DesignGrid = Array<TileId | null>;
