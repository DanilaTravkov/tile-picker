"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, RotateCcw, Trash2 } from "lucide-react";
import React from "react";
import { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  incrementQuantity,
  removeItem,
  restoreNextItem,
  setQuantity
} from "@/features/cart/cartSlice";
import {
  calculateGrandTotal,
  calculateShipping,
  calculateSubtotal,
  formatCurrency
} from "@/features/cart/cartMath";
import { cn } from "@/shared/lib/classNames";
import { TileSwatch } from "@/shared/ui/TileSwatch";
import type { TileId } from "@/shared/types";

const headerCells = ["Tile Collection", "Item", "Quantity (sq. ft.)", "Unit Price ($)", "Actions"];
const cartTableGrid =
  "grid-cols-[.98fr_.86fr_.94fr_1.02fr_.98fr] min-[430px]:grid-cols-[1.12fr_.95fr_1.08fr_.94fr_1.02fr] sm:grid-cols-[1.18fr_1fr_1.08fr_1fr_1.08fr] xl:grid-cols-[1.12fr_.86fr_1.35fr_.9fr_1.04fr]";

export function ShoppingCart({ className }: { className?: string }) {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.cart);
  const totals = useMemo(() => {
    const subtotal = calculateSubtotal(items);
    const shipping = calculateShipping(subtotal);
    return {
      subtotal,
      shipping,
      grandTotal: calculateGrandTotal(items)
    };
  }, [items]);

  return (
    <section id="order" className={cn("relative w-full", className)}>
      <div className="absolute -top-[38px] left-0 hidden h-[32px] items-center justify-between xl:flex">
        <h2 className="font-display text-[26px] uppercase leading-none">Shopping Cart & Design Tool</h2>
      </div>

      <div>
        <div>
          <div className="overflow-hidden rounded-[3px] border-2 border-kiln-line bg-kiln-paper/75">
            <div className={cn("grid border-b-2 border-kiln-line bg-kiln-panel/80", cartTableGrid)}>
              {headerCells.map((cell) => (
                <div
                  key={cell}
                  className="flex h-[48px] items-center justify-center border-r-2 border-kiln-line px-0.5 py-1 text-center font-display text-[10px] uppercase leading-tight last:border-r-0 min-[430px]:px-1 min-[430px]:text-[11px] sm:h-[64px] sm:px-2 sm:text-[16px] xl:h-[74px] xl:py-0 xl:text-[14px]"
                >
                  {cell}
                </div>
              ))}
            </div>

            <AnimatePresence initial={false}>
              {items.map((tile) => (
                <motion.div
                  key={tile.id}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.18 }}
                  className={cn("grid min-h-[78px] border-b-2 border-kiln-line last:border-b-0 sm:min-h-[118px] xl:min-h-[90px]", cartTableGrid)}
                >
                  <div className="flex flex-col items-center justify-center gap-1 border-r-2 border-kiln-line p-1 text-center">
                    <TileSwatch tile={tile} className="h-9 w-9 min-[430px]:h-10 min-[430px]:w-10 sm:h-[62px] sm:w-[62px] xl:h-10 xl:w-10" />
                    <span className="px-0.5 pb-0.5 font-display text-[10px] uppercase leading-tight min-[430px]:text-[11px] sm:text-[18px] xl:text-[13px]">
                      {tile.collection}
                    </span>
                  </div>
                  <div className="flex items-center justify-center border-r-2 border-kiln-line p-2">
                    <TileSwatch tile={tile} className="h-[48px] w-[48px] border-0 min-[430px]:h-[52px] min-[430px]:w-[52px] sm:h-[82px] sm:w-[82px] xl:h-[56px] xl:w-[56px]" />
                  </div>
                  <div className="flex items-center justify-center border-r-2 border-kiln-line px-1">
                    <QuantityControl
                      id={tile.id}
                      value={tile.quantity}
                      onChange={(quantity) => dispatch(setQuantity({ id: tile.id, quantity }))}
                    />
                  </div>
                  <div className="flex items-center justify-center border-r-2 border-kiln-line px-0.5 text-center font-display text-[12px] uppercase min-[430px]:px-1 min-[430px]:text-[13px] sm:text-[20px] xl:text-[15px]">
                    [ {formatCurrency(tile.price)} ]
                  </div>
                  <div className="grid grid-cols-2 place-items-center gap-x-0.5 gap-y-1 px-0.5 py-2 min-[430px]:gap-x-1 min-[430px]:px-1">
                    <button
                      type="button"
                      title={`Add ${tile.name}`}
                      aria-label={`Increase ${tile.name} quantity`}
                      onClick={() => dispatch(incrementQuantity(tile.id))}
                      className="inline-flex h-6 w-6 items-center justify-center rounded border-2 border-kiln-line bg-kiln-teal text-kiln-cream shadow-[1px_1px_0_#111] transition hover:-translate-y-0.5 sm:h-9 sm:w-9 xl:h-7 xl:w-7"
                    >
                      <Plus className="h-4 w-4 stroke-[3] sm:h-6 sm:w-6 xl:h-4 xl:w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      title={`Remove ${tile.name}`}
                      aria-label={`Remove ${tile.name} from cart`}
                      onClick={() => dispatch(removeItem(tile.id))}
                      className="inline-flex h-6 w-6 items-center justify-center rounded border-2 border-kiln-line bg-kiln-clay text-kiln-cream shadow-[1px_1px_0_#111] transition hover:-translate-y-0.5 sm:h-9 sm:w-9 xl:h-7 xl:w-7"
                    >
                      <Trash2 className="h-4 w-4 stroke-[2.6] sm:h-6 sm:w-6 xl:h-4 xl:w-4" aria-hidden="true" />
                    </button>
                    <span className="font-display text-[8px] uppercase leading-none min-[430px]:text-[9px] sm:text-[13px] xl:text-[11px]">
                      Add
                    </span>
                    <span className="font-display text-[8px] uppercase leading-none min-[430px]:text-[9px] sm:text-[13px] xl:text-[11px]">
                      Remove
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-2 grid grid-cols-[1fr_auto] items-start gap-2 sm:grid-cols-[1fr_248px] xl:grid-cols-[1fr_256px]">
            <button
              type="button"
              onClick={() => dispatch(restoreNextItem())}
              className="inline-flex min-h-10 w-[150px] items-center justify-center gap-1 justify-self-center rounded border-2 border-kiln-line bg-kiln-panel px-2 py-1 font-display text-[12px] uppercase leading-none shadow-[2px_2px_0_#111] transition hover:-translate-y-0.5 sm:min-h-[58px] sm:w-[230px] sm:text-[20px] xl:min-h-[84px] xl:w-[190px] xl:px-3 xl:py-2 xl:text-[15px]"
            >
              <Plus className="h-5 w-5 stroke-[3] sm:h-7 sm:w-7 xl:h-5 xl:w-5" aria-hidden="true" />
              <TileSwatch pattern="dot" className="h-6 w-6 sm:h-9 sm:w-9 xl:h-8 xl:w-8" />
              <span className="whitespace-nowrap">Add New Tile<br />To Cart</span>
            </button>

            <TotalsList
              subtotal={totals.subtotal}
              shipping={totals.shipping}
              grandTotal={totals.grandTotal}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function QuantityControl({
  id,
  value,
  onChange
}: {
  id: TileId;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center justify-center gap-1">
        <label className="sr-only" htmlFor={`quantity-${id}`}>
          Quantity
        </label>
        <button
          type="button"
          title="Decrease quantity"
          aria-label="Decrease quantity"
          onClick={() => onChange(value - 1)}
          className="hidden h-7 w-7 items-center justify-center rounded border-2 border-kiln-line bg-kiln-panel shadow-[1px_1px_0_#111] transition hover:-translate-y-0.5 xl:inline-flex xl:h-6 xl:w-6"
        >
          <Minus className="h-4 w-4 stroke-[3]" aria-hidden="true" />
        </button>
        <span className="font-display text-lg min-[430px]:text-xl sm:text-3xl xl:text-xl">[</span>
        <input
          id={`quantity-${id}`}
          type="number"
          min={0}
          inputMode="numeric"
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="h-7 w-7 border-0 bg-transparent text-center font-display text-[12px] outline-none min-[430px]:w-8 min-[430px]:text-[13px] sm:h-10 sm:w-12 sm:text-[22px] xl:h-7 xl:w-8 xl:text-[18px]"
        />
        <span className="font-display text-lg min-[430px]:text-xl sm:text-3xl xl:text-xl">]</span>
        <button
          type="button"
          title="Increase quantity"
          aria-label="Increase quantity"
          onClick={() => onChange(value + 1)}
          className="hidden h-7 w-7 items-center justify-center rounded border-2 border-kiln-line bg-kiln-teal text-kiln-cream shadow-[1px_1px_0_#111] transition hover:-translate-y-0.5 xl:inline-flex xl:h-6 xl:w-6"
        >
          <Plus className="h-4 w-4 stroke-[3]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function TotalsList({
  subtotal,
  shipping,
  grandTotal,
  compact = false
}: {
  subtotal: number;
  shipping: number;
  grandTotal: number;
  compact?: boolean;
}) {
  const rows = [
    ["Subtotal", formatCurrency(subtotal)],
    ["Shipping", shipping === 0 ? "$0.00" : formatCurrency(shipping)],
    ["Grand Total", formatCurrency(grandTotal)]
  ];

  return (
    <dl className={cn("grid justify-end gap-1 font-display uppercase", compact ? "text-sm" : "text-[13px] sm:text-[19px] xl:text-[15px]")}>
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="grid grid-cols-[70px_86px] items-center gap-1 min-[390px]:grid-cols-[74px_102px] sm:grid-cols-[92px_148px] sm:gap-2 xl:grid-cols-[80px_168px]"
        >
          <dt className="text-right leading-none">{label}:</dt>
          <dd className="w-full whitespace-nowrap rounded-[2px] border-2 border-kiln-line bg-kiln-cream px-1 py-0.5 text-right leading-none xl:px-1.5">
            [ {value} ]
          </dd>
        </div>
      ))}
      {shipping === 0 && (
        <div className="flex items-center justify-end gap-1 text-right text-[10px] text-kiln-teal sm:text-[14px] xl:text-[0.7rem]">
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Free shipping unlocked
        </div>
      )}
    </dl>
  );
}
