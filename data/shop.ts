import type { Product } from "./products";

export const prices = { shirt: 2490, tank: 3490, hoodie: 5490 };
export const freeFrom = 6900;
export const money = (cents: number) => currency.format(cents / 100);
export function totals(subtotal: number) {
  const shipping = subtotal && subtotal < freeFrom ? 490 : 0;
  return { shipping, total: subtotal + shipping };
}
const currency = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

export function priceFor(kind: Product["kind"]) {
  return currency.format(prices[kind] / 100);
}

export const shippingNote = "Versand innerhalb Deutschlands für 4,90 € pro Bestellung. Ab 69 € Warenwert versandkostenfrei.";

export function sizesFor(kind: Product["kind"]) {
  const standard = ["S", "M", "L", "XL", "2XL"];
  return kind === "tank" ? ["XS", ...standard] : standard;
}
