import { describe, expect, it } from "vitest";
import {
  calculateGrandTotal,
  calculateShipping,
  calculateSubtotal,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING
} from "@/features/cart/cartMath";
import type { TileItem } from "@/shared/types";

const items: TileItem[] = [
  {
    id: "ocean-wave",
    name: "Ocean Wave",
    collection: "Ocean Wave",
    price: 28,
    quantity: 2,
    pattern: "wave",
    color: "#344463"
  },
  {
    id: "forest-fern",
    name: "Forest Fern",
    collection: "Forest Fern",
    price: 30,
    quantity: 3,
    pattern: "fern",
    color: "#4b8b7f"
  }
];

describe("cart calculations", () => {
  it("calculates subtotal from quantity and unit price", () => {
    expect(calculateSubtotal(items)).toBe(146);
  });

  it("applies standard shipping at and below the threshold", () => {
    expect(calculateShipping(0)).toBe(STANDARD_SHIPPING);
    expect(calculateShipping(FREE_SHIPPING_THRESHOLD)).toBe(STANDARD_SHIPPING);
  });

  it("applies free shipping above the threshold", () => {
    expect(calculateShipping(FREE_SHIPPING_THRESHOLD + 1)).toBe(0);
  });

  it("calculates grand total with shipping", () => {
    expect(calculateGrandTotal(items)).toBe(171);
  });

  it("calculates grand total without shipping above the free-shipping threshold", () => {
    expect(
      calculateGrandTotal([
        {
          ...items[0],
          quantity: 20,
          price: 30
        }
      ])
    ).toBe(600);
  });
});
