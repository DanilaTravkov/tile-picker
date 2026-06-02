import { initialTiles } from "@/shared/data/tiles";
import { cn } from "@/shared/lib/classNames";
import { TileSwatch } from "@/shared/ui/TileSwatch";

interface DecorativeTilesProps {
  className?: string;
  compact?: boolean;
}

export function DecorativeTiles({ className, compact = false }: DecorativeTilesProps) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      {initialTiles.map((tile) => (
        <TileSwatch
          key={tile.id}
          tile={tile}
          className={cn(compact ? "h-8 w-8 xl:h-7 xl:w-7" : "h-11 w-11", "shadow-[2px_2px_0_#111]")}
        />
      ))}
    </div>
  );
}

export function PageDecor() {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-[62px] z-0 flex justify-between px-0 xl:hidden" aria-hidden="true">
        <TileSwatch tile={initialTiles[0]} className="h-11 w-11 translate-x-[-18px] rotate-[-8deg]" />
        <TileSwatch tile={initialTiles[3]} className="h-11 w-11 translate-x-[18px] rotate-[8deg]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[156px] z-0 flex justify-between px-0 xl:hidden" aria-hidden="true">
        <TileSwatch tile={initialTiles[1]} className="h-10 w-10 translate-x-[-20px] rotate-[5deg]" />
        <TileSwatch tile={initialTiles[0]} className="h-10 w-10 translate-x-[20px] rotate-[-5deg]" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-2 z-0 flex justify-between px-4 xl:hidden" aria-hidden="true">
        <div className="flex items-end gap-2">
          {initialTiles.slice(0, 3).map((tile, index) => (
            <TileSwatch
              key={tile.id}
              tile={tile}
              className={cn("h-11 w-11", index % 2 === 0 ? "rotate-1" : "-rotate-1")}
            />
          ))}
        </div>
        <TileSwatch tile={initialTiles[3]} className="h-11 w-11 rotate-[-8deg]" />
      </div>

      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden xl:block" aria-hidden="true">
        <div className="absolute left-0 top-10 flex items-start gap-2">
          <CornerMotif className="h-16 w-16 -translate-x-8 rotate-90 text-kiln-teal" />
          <LeafSprig className="h-[72px] w-[170px] -rotate-3 text-kiln-teal" />
          <ArchMotif className="h-16 w-16 rotate-1 text-kiln-clay" />
          <LeafSprig className="h-12 w-[120px] rotate-6 text-kiln-teal" />
        </div>

        <div className="absolute right-0 top-9 flex items-start gap-2">
          <LeafSprig className="h-12 w-[120px] -rotate-6 scale-x-[-1] text-kiln-teal" />
          <ArchMotif className="h-16 w-16 -rotate-1 text-kiln-clay" />
          <LeafSprig className="h-[72px] w-[170px] rotate-3 scale-x-[-1] text-kiln-teal" />
          <CornerMotif className="h-16 w-16 translate-x-8 rotate-[-90deg] text-kiln-navy" />
        </div>

        <div className="absolute -left-16 top-56 grid gap-4">
          {initialTiles.map((tile) => (
            <TileSwatch key={tile.id} tile={tile} className="h-12 w-12 rotate-3" />
          ))}
        </div>
        <LeafVine className="absolute -left-2 top-[250px] h-[390px] w-16 text-kiln-teal" />
        <ArchMotif className="absolute -left-8 top-[100px] h-20 w-20 rotate-[-8deg] text-kiln-gold" />
        <CornerMotif className="absolute -left-5 top-[232px] h-14 w-14 rotate-90 text-kiln-navy" />
        <CornerMotif className="absolute -left-5 bottom-[86px] h-14 w-14 rotate-90 text-kiln-clay" />

        <div className="absolute -right-16 top-56 grid gap-4">
          {initialTiles
            .slice()
            .reverse()
            .map((tile) => (
              <TileSwatch key={tile.id} tile={tile} className="h-12 w-12 -rotate-3" />
            ))}
        </div>
        <LeafVine className="absolute -right-2 top-[250px] h-[390px] w-16 scale-x-[-1] text-kiln-teal" />
        <ArchMotif className="absolute -right-8 top-[100px] h-20 w-20 rotate-[8deg] text-kiln-gold" />
        <CornerMotif className="absolute -right-5 top-[232px] h-14 w-14 rotate-[-90deg] text-kiln-navy" />
        <CornerMotif className="absolute -right-5 bottom-[86px] h-14 w-14 rotate-[-90deg] text-kiln-clay" />

        <div className="absolute bottom-4 left-12 flex gap-3">
          {initialTiles.map((tile, index) => (
            <TileSwatch
              key={tile.id}
              tile={tile}
              className={cn("h-14 w-14", index % 2 === 0 ? "rotate-1" : "-rotate-1")}
              />
            ))}
        </div>
        <div className="absolute bottom-2 left-[196px] flex items-end gap-2">
          <ArchMotif className="h-14 w-14 rotate-90 text-kiln-clay" />
          <MiniLeafCluster className="h-16 w-24 text-kiln-teal" />
          <DotStem className="h-16 w-16 text-kiln-clay" />
        </div>
        <HandTileDecor className="absolute bottom-[82px] left-[330px] h-[122px] w-[170px] rotate-[-8deg]" tileIndex={2} />

        <div className="absolute bottom-4 right-12 flex gap-3">
          {initialTiles
            .slice()
            .reverse()
            .map((tile, index) => (
              <TileSwatch
                key={tile.id}
                tile={tile}
                className={cn("h-14 w-14", index % 2 === 0 ? "-rotate-2" : "rotate-2")}
              />
            ))}
        </div>
        <div className="absolute bottom-2 right-[196px] flex items-end gap-2">
          <DotStem className="h-16 w-16 scale-x-[-1] text-kiln-clay" />
          <MiniLeafCluster className="h-16 w-24 scale-x-[-1] text-kiln-teal" />
          <ArchMotif className="h-14 w-14 rotate-[-90deg] text-kiln-clay" />
        </div>
        <HandTileDecor className="absolute bottom-[78px] right-[330px] h-[130px] w-[175px] rotate-[14deg] scale-x-[-1]" tileIndex={3} />
      </div>
    </>
  );
}

function LeafSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 80" className={className} role="presentation">
      <path d="M8 58 C42 28 92 20 170 22" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {[
        [30, 44, -44],
        [46, 36, -30],
        [64, 30, -38],
        [84, 26, -24],
        [104, 24, -36],
        [126, 23, -18],
        [146, 23, -30]
      ].map(([x, y, rotate]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate})`}>
          <ellipse cx="0" cy="-11" rx="6" ry="18" fill="currentColor" opacity="0.9" />
          <ellipse cx="0" cy="12" rx="5" ry="16" fill="currentColor" opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

function LeafVine({ className }: { className?: string }) {
  const leaves = [
    [35, 44, -34, -1],
    [36, 76, 30, 1],
    [34, 112, -30, -1],
    [37, 148, 34, 1],
    [33, 186, -34, -1],
    [38, 222, 30, 1],
    [34, 260, -30, -1],
    [37, 298, 33, 1],
    [35, 336, -32, -1],
    [36, 374, 28, 1]
  ];

  return (
    <svg viewBox="0 0 70 420" className={className} role="presentation">
      <path
        d="M36 10 C32 58 41 104 36 150 C31 196 40 242 35 288 C31 334 34 374 31 413"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {leaves.map(([x, y, rotate, side]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${side} 1)`}>
          <path
            d="M0 0 C9 -13 27 -16 40 -5 C28 8 10 10 0 0 Z"
            fill="currentColor"
            opacity="0.78"
          />
          <path
            d="M5 -1 C16 -5 27 -6 36 -5"
            fill="none"
            stroke="#f6f0d9"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.35"
          />
        </g>
      ))}
    </svg>
  );
}

function MiniLeafCluster({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 80" className={className} role="presentation">
      <path d="M8 68 C28 40 58 28 100 14" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      {[18, 32, 46, 60, 76, 92].map((x, index) => (
        <g key={x} transform={`translate(${x} ${64 - index * 8}) rotate(${-34 + index * 5})`}>
          <ellipse cx="0" cy="-8" rx="5" ry="16" fill="currentColor" opacity="0.88" />
          <ellipse cx="0" cy="9" rx="4" ry="13" fill="currentColor" opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

function DotStem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 70 80" className={className} role="presentation">
      <path d="M34 75 C30 48 37 30 50 9" fill="none" stroke="#4b8b7f" strokeWidth="4" strokeLinecap="round" />
      <circle cx="22" cy="38" r="8" fill="currentColor" />
      <circle cx="45" cy="24" r="6" fill="currentColor" />
      <circle cx="48" cy="52" r="9" fill="currentColor" />
      <path d="M17 58 C24 52 29 49 38 48" fill="none" stroke="#4b8b7f" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function ArchMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="presentation">
      <rect x="7" y="7" width="86" height="86" rx="3" fill="#f6f0d9" stroke="#16120d" strokeWidth="4" />
      <path d="M18 72 L18 44 C18 24 34 14 50 14 C66 14 82 24 82 44 L82 72 Z" fill="currentColor" opacity="0.9" />
      <path d="M31 72 L31 47 C31 34 40 28 50 28 C60 28 69 34 69 47 L69 72" fill="#f6f0d9" stroke="#16120d" strokeWidth="4" />
      <path d="M7 79 H93" stroke="#16120d" strokeWidth="4" />
    </svg>
  );
}

function CornerMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="presentation">
      <rect x="6" y="6" width="88" height="88" rx="3" fill="#f6f0d9" stroke="#16120d" strokeWidth="4" />
      <path d="M-2 100 L100 -2 L100 100 Z" fill="currentColor" opacity="0.9" />
      <path d="M14 86 C30 64 46 54 76 46" fill="none" stroke="#f6f0d9" strokeWidth="6" strokeLinecap="round" />
      <path d="M56 12 C66 26 78 34 94 37" fill="none" stroke="#f6f0d9" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function HandTileDecor({ className, tileIndex }: { className?: string; tileIndex: number }) {
  const tile = initialTiles[tileIndex] ?? initialTiles[0];

  return (
    <div className={cn("relative", className)}>
      <svg viewBox="0 0 180 130" className="absolute inset-0 h-full w-full text-kiln-line" role="presentation">
        <path d="M24 108 C48 82 72 62 93 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M72 78 C86 86 95 99 111 124" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M82 55 C104 74 116 96 128 125" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M96 48 C116 64 132 92 145 126" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M104 42 C116 49 126 58 134 70" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <TileSwatch tile={tile} className="absolute left-[56px] top-[8px] h-[66px] w-[66px] rotate-[-14deg] shadow-[2px_2px_0_#111]" />
    </div>
  );
}
