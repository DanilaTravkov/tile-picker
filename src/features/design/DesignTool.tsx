"use client";

import { motion } from "framer-motion";
import { Paintbrush, RotateCcw, X } from "lucide-react";
import React from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { clearCell, placeSelectedTile, placeTile, resetGrid, selectTile } from "@/features/design/designSlice";
import { initialTiles } from "@/shared/data/tiles";
import { cn } from "@/shared/lib/classNames";
import { TileSwatch } from "@/shared/ui/TileSwatch";
import type { TileId } from "@/shared/types";

export function DesignTool() {
  const dispatch = useAppDispatch();
  const { grid, selectedTileId } = useAppSelector((state) => state.design);
  const selectedTile = initialTiles.find((tile) => tile.id === selectedTileId) ?? initialTiles[0];

  return (
    <section className="hidden w-full overflow-hidden rounded-[3px] border-2 border-kiln-line bg-kiln-paper/80 xl:block">
      <div className="grid grid-cols-[1fr_154px]">
        <div className="">
          <div className="h-[72px] border-b-2 border-kiln-line bg-kiln-panel/80 px-4 py-3 text-center">
            <h2 className="font-display text-[22px] uppercase leading-none">Visualize Your Order:</h2>
            <p className="mt-1.5 font-display text-[13px] leading-none">Select a tile, then click the grid to create patterns.</p>
          </div>

          <div className="flex flex-col items-center justify-start px-3 pb-1 pt-3">
            <div className="grid aspect-square w-full max-w-[480px] grid-cols-6 grid-rows-6 gap-[2px] overflow-hidden rounded-[3px] border-2 border-kiln-line bg-kiln-line shadow-[3px_3px_0_#111]">
              {grid.map((tileId, index) => {
                const tile = initialTiles.find((item) => item.id === tileId);
                return (
                  <motion.button
                    layout
                    key={index}
                    type="button"
                    aria-label={`Design grid cell ${index + 1}`}
                    onClick={() => dispatch(placeSelectedTile(index))}
                    onDoubleClick={() => dispatch(clearCell(index))}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault();
                      const droppedTileId = event.dataTransfer.getData("text/plain") as TileId;
                      if (droppedTileId) {
                        dispatch(placeTile({ index, tileId: droppedTileId }));
                      }
                    }}
                    className="min-h-0 min-w-0 bg-kiln-cream transition hover:bg-kiln-panel/70"
                    whileTap={{ scale: 0.96 }}
                  >
                    {tile ? <TileSwatch tile={tile} frameless className="block h-full w-full" /> : null}
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-1 h-3 w-24 rounded-full border-2 border-kiln-line bg-kiln-navy" />
          </div>
        </div>

        <aside className="flex flex-col">
          <div className="flex h-[72px] items-center justify-center border-b-2 border-kiln-line bg-kiln-panel/80 px-2 text-center font-display text-[25px] uppercase leading-none">
            Design Palette
          </div>
          <div className="grid grid-cols-2 gap-2.5 p-3">
            {initialTiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                title={`Select ${tile.name}`}
                draggable
                onDragStart={(event) => event.dataTransfer.setData("text/plain", tile.id)}
                onClick={() => dispatch(selectTile(tile.id))}
                className={cn(
                  "rounded-sm border-2 bg-kiln-cream p-1 transition hover:-translate-y-0.5",
                  selectedTileId === tile.id
                    ? "border-kiln-navy shadow-[3px_3px_0_#111]"
                    : "border-kiln-line shadow-[1px_1px_0_#111]"
                )}
              >
                <TileSwatch tile={tile} frameless className="h-[50px] w-[50px]" />
              </button>
            ))}
            {initialTiles.map((tile) => (
              <button
                key={`${tile.id}-alt`}
                type="button"
                title={`Select ${tile.name}`}
                draggable
                onDragStart={(event) => event.dataTransfer.setData("text/plain", tile.id)}
                onClick={() => dispatch(selectTile(tile.id))}
                className="rounded-sm border-2 border-kiln-line bg-kiln-cream p-1 shadow-[1px_1px_0_#111] transition hover:-translate-y-0.5"
              >
                <TileSwatch tile={tile} frameless className="h-[50px] w-[50px] rotate-90" />
              </button>
            ))}
          </div>

          <div className="mt-1 border-t-2 border-kiln-line p-3">
            <div className="mb-2 flex items-center gap-2 pb-1 font-display text-sm uppercase leading-tight">
              <Paintbrush className="h-5 w-5 stroke-kiln-teal" aria-hidden="true" />
              <span>{selectedTile.name}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                title="Reset grid"
                onClick={() => dispatch(resetGrid())}
                className="inline-flex h-9 items-center justify-center rounded border-2 border-kiln-line bg-kiln-panel transition hover:-translate-y-0.5"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                title="Clear selected tile"
                onClick={() => dispatch(selectTile("ocean-wave"))}
                className="inline-flex h-9 items-center justify-center rounded border-2 border-kiln-line bg-kiln-panel transition hover:-translate-y-0.5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
