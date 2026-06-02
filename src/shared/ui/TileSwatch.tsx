import React from "react";
import { cn } from "@/shared/lib/classNames";
import type { TileItem, TilePattern } from "@/shared/types";

interface TileSwatchProps {
  tile?: Pick<TileItem, "name" | "pattern">;
  pattern?: TilePattern;
  className?: string;
  frameless?: boolean;
  muted?: boolean;
}

const patternTone: Record<TilePattern, string> = {
  wave: "bg-[#f3efd7] text-kiln-navy",
  fern: "bg-[#eef3dc] text-kiln-teal",
  dot: "bg-[#fff2df] text-kiln-clay",
  star: "bg-[#fbf0c9] text-kiln-gold"
};

export function TileSwatch({ tile, pattern, className, frameless = false, muted = false }: TileSwatchProps) {
  const activePattern = pattern ?? tile?.pattern ?? "wave";

  return (
    <span
      aria-label={tile?.name ?? `${activePattern} tile`}
      className={cn(
        "relative inline-flex aspect-square min-w-0 items-center justify-center overflow-hidden rounded-[2px] bg-kiln-cream",
        frameless ? "border-0" : "border-2 border-kiln-line",
        patternTone[activePattern],
        muted && "opacity-70",
        className
      )}
    >
      <PatternSvg pattern={activePattern} />
    </span>
  );
}

function PatternSvg({ pattern }: { pattern: TilePattern }) {
  if (pattern === "fern") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" role="presentation">
        <path d="M18 76 C36 55 54 35 82 16" fill="none" stroke="currentColor" strokeWidth="7" />
        {Array.from({ length: 7 }).map((_, index) => {
          const offset = 22 + index * 8;
          return (
            <g key={offset} transform={`translate(${offset} ${78 - index * 8}) rotate(-37)`}>
              <ellipse cx="0" cy="-10" rx="6" ry="18" fill="currentColor" opacity="0.88" />
              <ellipse cx="0" cy="10" rx="6" ry="18" fill="currentColor" opacity="0.72" />
            </g>
          );
        })}
        <path d="M10 24 C28 35 40 44 55 61" fill="none" stroke="currentColor" strokeWidth="4" opacity="0.55" />
      </svg>
    );
  }

  if (pattern === "dot") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" role="presentation">
        {[
          [24, 22, 11],
          [58, 18, 8],
          [78, 44, 12],
          [36, 52, 16],
          [18, 78, 9],
          [64, 76, 13]
        ].map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="currentColor" opacity="0.9" />
        ))}
      </svg>
    );
  }

  if (pattern === "star") {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" role="presentation">
        <path
          d="M52 11 L60 38 L88 27 L70 51 L94 68 L64 67 L58 94 L47 68 L19 84 L35 58 L8 44 L39 40 Z"
          fill="currentColor"
        />
        <path
          d="M18 18 L26 31 L41 23 L33 39 L45 48 L29 49 L24 64 L16 50 L2 52 L14 39 Z"
          fill="currentColor"
          opacity="0.45"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" role="presentation">
      <rect width="100" height="100" fill="currentColor" opacity="0.08" />
      {[12, 34, 56, 78].map((y, index) => (
        <path
          key={y}
          d={`M-10 ${y} C15 ${y - 18}, 35 ${y + 18}, 60 ${y} S95 ${y - 18}, 112 ${y}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={index === 1 ? 8 : 6}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
