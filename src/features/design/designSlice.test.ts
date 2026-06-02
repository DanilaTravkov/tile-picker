import designReducer, {
  clearCell,
  placeSelectedTile,
  placeTile,
  resetGrid,
  selectTile
} from "@/features/design/designSlice";
import { initialDesignGrid } from "@/shared/data/tiles";

describe("designSlice", () => {
  it("initializes the 6x6 visualizer grid from the mockup data", () => {
    const state = designReducer(undefined, { type: "design/init" });

    expect(state.grid).toHaveLength(36);
    expect(state.grid).toEqual(initialDesignGrid);
    expect(state.selectedTileId).toBe("ocean-wave");
  });

  it("selects a palette tile and places it into a grid cell", () => {
    let state = designReducer(undefined, { type: "design/init" });

    state = designReducer(state, selectTile("forest-fern"));
    state = designReducer(state, placeSelectedTile(0));

    expect(state.selectedTileId).toBe("forest-fern");
    expect(state.grid[0]).toBe("forest-fern");
  });

  it("supports direct drag/drop placement, clearing, and reset", () => {
    let state = designReducer(undefined, { type: "design/init" });

    state = designReducer(state, placeTile({ index: 35, tileId: "yellow-star" }));
    expect(state.grid[35]).toBe("yellow-star");

    state = designReducer(state, clearCell(35));
    expect(state.grid[35]).toBeNull();

    state = designReducer(state, resetGrid());
    expect(state.grid).toEqual(initialDesignGrid);
    expect(state.selectedTileId).toBe("ocean-wave");
  });
});
