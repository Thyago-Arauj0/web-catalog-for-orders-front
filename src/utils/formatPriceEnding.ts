export function formatPriceEnding(value: number) {
  const rounded = Math.floor(value);
  return rounded + 0.99;
}