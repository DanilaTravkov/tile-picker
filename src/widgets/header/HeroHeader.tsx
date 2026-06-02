import { Landmark, Flame } from "lucide-react";
import { initialTiles } from "@/shared/data/tiles";
import { cn } from "@/shared/lib/classNames";
import { DecorativeTiles } from "@/shared/ui/DecorativeTiles";
import { TileSwatch } from "@/shared/ui/TileSwatch";

export function HeroHeader() {
  return (
    <header className="relative z-10 mx-auto max-w-[1880px] overflow-hidden px-3 pb-4 pt-4 text-center sm:px-4 sm:pt-5 xl:overflow-visible xl:pb-10 xl:pt-10">
      <div className="flex items-center justify-center gap-4 xl:gap-8">
        <Landmark className="hidden h-12 w-12 stroke-kiln-teal stroke-[1.9] xl:block" aria-hidden="true" />
        <div>
          <h1 className="mx-auto max-w-full whitespace-nowrap font-display text-[clamp(28px,7.2vw,58px)] uppercase leading-[0.88] tracking-normal text-kiln-ink xl:text-[54px]">
            Ceramic Tile Order Form
          </h1>
          <div className="mt-2 flex items-center justify-center gap-1 min-[430px]:gap-2 xl:gap-4">
            <HeaderTileStrip className="xl:hidden" offset={0} />
            <DecorativeTiles compact className="hidden xl:flex" />
            <p className="shrink-0 font-display text-[clamp(20px,6vw,34px)] uppercase leading-none xl:text-[32px]">
              The Artisan Kiln
            </p>
            <HeaderTileStrip className="xl:hidden" offset={1} />
            <DecorativeTiles compact className="hidden xl:flex" />
          </div>
        </div>
        <Flame className="hidden h-12 w-12 stroke-kiln-clay stroke-[1.9] xl:block" aria-hidden="true" />
      </div>
    </header>
  );
}

function HeaderTileStrip({ className, offset = 0 }: { className?: string; offset?: number }) {
  const tiles = [0, 1, 2].map((index) => initialTiles[(index + offset) % initialTiles.length]);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {tiles.map((tile) => (
        <TileSwatch key={`${tile.id}-${offset}`} tile={tile} className="h-5 w-5 shadow-[1px_1px_0_#111] min-[430px]:h-7 min-[430px]:w-7 sm:h-8 sm:w-8" />
      ))}
    </div>
  );
}
