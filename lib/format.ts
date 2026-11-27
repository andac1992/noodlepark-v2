const tryFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 389.9 → "₺389,90" */
export function formatPrice(value: number): string {
  return tryFormatter.format(value);
}
