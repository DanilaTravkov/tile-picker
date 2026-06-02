import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialTiles } from "@/shared/data/tiles";
import type { TileId, TileItem } from "@/shared/types";

interface CartState {
  items: TileItem[];
  removedItems: TileItem[];
}

const initialState: CartState = {
  items: initialTiles,
  removedItems: []
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    incrementQuantity(state, action: PayloadAction<TileId>) {
      const item = state.items.find((tile) => tile.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity(state, action: PayloadAction<TileId>) {
      const item = state.items.find((tile) => tile.id === action.payload);
      if (item) {
        item.quantity = Math.max(0, item.quantity - 1);
      }
    },
    setQuantity(state, action: PayloadAction<{ id: TileId; quantity: number }>) {
      const item = state.items.find((tile) => tile.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(0, Math.floor(action.payload.quantity || 0));
      }
    },
    removeItem(state, action: PayloadAction<TileId>) {
      const item = state.items.find((tile) => tile.id === action.payload);
      state.items = state.items.filter((tile) => tile.id !== action.payload);
      if (item && !state.removedItems.some((tile) => tile.id === item.id)) {
        state.removedItems.push(item);
      }
    },
    restoreNextItem(state) {
      const [nextItem, ...rest] = state.removedItems;
      if (nextItem) {
        state.items.push(nextItem);
        state.removedItems = rest;
      }
    }
  }
});

export const {
  decrementQuantity,
  incrementQuantity,
  removeItem,
  restoreNextItem,
  setQuantity
} = cartSlice.actions;

export default cartSlice.reducer;
