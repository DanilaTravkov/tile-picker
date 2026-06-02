import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialDesignGrid } from "@/shared/data/tiles";
import type { DesignGrid, TileId } from "@/shared/types";

interface DesignState {
  selectedTileId: TileId;
  grid: DesignGrid;
}

const initialState: DesignState = {
  selectedTileId: "ocean-wave",
  grid: initialDesignGrid
};

export const designSlice = createSlice({
  name: "design",
  initialState,
  reducers: {
    selectTile(state, action: PayloadAction<TileId>) {
      state.selectedTileId = action.payload;
    },
    placeSelectedTile(state, action: PayloadAction<number>) {
      const index = action.payload;
      if (index >= 0 && index < state.grid.length) {
        state.grid[index] = state.selectedTileId;
      }
    },
    placeTile(state, action: PayloadAction<{ index: number; tileId: TileId }>) {
      const { index, tileId } = action.payload;
      if (index >= 0 && index < state.grid.length) {
        state.grid[index] = tileId;
      }
    },
    clearCell(state, action: PayloadAction<number>) {
      const index = action.payload;
      if (index >= 0 && index < state.grid.length) {
        state.grid[index] = null;
      }
    },
    resetGrid(state) {
      state.grid = initialDesignGrid;
      state.selectedTileId = "ocean-wave";
    }
  }
});

export const { clearCell, placeSelectedTile, placeTile, resetGrid, selectTile } =
  designSlice.actions;

export default designSlice.reducer;
