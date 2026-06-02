import type { TileItem } from "@/shared/types";

export const FREE_SHIPPING_THRESHOLD = 500;
export const STANDARD_SHIPPING = 25;

export function calculateSubtotal(items: TileItem[]): number {
  return items.reduce((total, item) => total + item.quantity * item.price, 0);
}

export function calculateShipping(subtotal: number): number {
  return subtotal > FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
}

export function calculateGrandTotal(items: TileItem[]): number {
  const subtotal = calculateSubtotal(items);
  return subtotal + calculateShipping(subtotal);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
  }).format(value);
}
