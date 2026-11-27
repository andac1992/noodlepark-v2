import { getExtra, getMenuItem, getRamen } from "@/data/menu";
import type { CartLine } from "@/store/useNoodleStore";

const round2 = (n: number) => Math.round(n * 100) / 100;

export function bowlUnitPrice(baseId: string, extras: readonly string[]): number {
  const base = getRamen(baseId)?.price ?? 0;
  const extrasTotal = extras.reduce((sum, id) => sum + (getExtra(id)?.price ?? 0), 0);
  return round2(base + extrasTotal);
}

export function lineUnitPrice(line: CartLine): number {
  return line.kind === "bowl"
    ? bowlUnitPrice(line.baseId, line.extras)
    : (getMenuItem(line.itemId)?.price ?? 0);
}

export function cartTotal(cart: readonly CartLine[]): number {
  return round2(cart.reduce((sum, line) => sum + lineUnitPrice(line) * line.qty, 0));
}

export function cartCount(cart: readonly CartLine[]): number {
  return cart.reduce((sum, line) => sum + line.qty, 0);
}
