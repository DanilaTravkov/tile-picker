import cartReducer, {
  decrementQuantity,
  incrementQuantity,
  removeItem,
  restoreNextItem,
  setQuantity
} from "@/features/cart/cartSlice";

describe("cartSlice", () => {
  it("initializes cart from the tile mockup data", () => {
    const state = cartReducer(undefined, { type: "cart/init" });

    expect(state.items.map((tile) => tile.id)).toEqual([
      "ocean-wave",
      "forest-fern",
      "terracotta-dot",
      "yellow-star"
    ]);
    expect(state.items[0].quantity).toBe(150);
  });

  it("changes tile quantity with increment, decrement, and direct input", () => {
    let state = cartReducer(undefined, { type: "cart/init" });

    state = cartReducer(state, incrementQuantity("ocean-wave"));
    expect(state.items.find((tile) => tile.id === "ocean-wave")?.quantity).toBe(151);

    state = cartReducer(state, decrementQuantity("ocean-wave"));
    expect(state.items.find((tile) => tile.id === "ocean-wave")?.quantity).toBe(150);

    state = cartReducer(state, setQuantity({ id: "ocean-wave", quantity: 42.8 }));
    expect(state.items.find((tile) => tile.id === "ocean-wave")?.quantity).toBe(42);
  });

  it("clamps quantity at zero", () => {
    let state = cartReducer(undefined, { type: "cart/init" });

    state = cartReducer(state, setQuantity({ id: "forest-fern", quantity: -20 }));
    expect(state.items.find((tile) => tile.id === "forest-fern")?.quantity).toBe(0);

    state = cartReducer(state, decrementQuantity("forest-fern"));
    expect(state.items.find((tile) => tile.id === "forest-fern")?.quantity).toBe(0);
  });

  it("removes and restores cart items", () => {
    let state = cartReducer(undefined, { type: "cart/init" });

    state = cartReducer(state, removeItem("terracotta-dot"));
    expect(state.items.map((tile) => tile.id)).not.toContain("terracotta-dot");
    expect(state.removedItems.map((tile) => tile.id)).toContain("terracotta-dot");

    state = cartReducer(state, restoreNextItem());
    expect(state.items.map((tile) => tile.id)).toContain("terracotta-dot");
    expect(state.removedItems).toHaveLength(0);
  });
});
