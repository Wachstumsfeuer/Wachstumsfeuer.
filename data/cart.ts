import { getProduct } from "./products";
import { prices, sizesFor, totals } from "./shop";

export type Item = { slug: string; size: string; qty: number };

export function calculate(items: Item[]) {
  if (!Array.isArray(items) || items.length > 16) throw Error("Warenkorb ungültig");
  const seen = new Set<string>();
  const lines = items.map(({slug, size, qty}) => {
    const product = getProduct(slug);
    if (!product || !sizesFor(product.kind).includes(size) ||
        !Number.isInteger(qty) || qty < 1 || qty > 10) throw Error("Variante ungültig");
    const id = slug + ":" + size;
    if (seen.has(id)) throw Error("Variante doppelt");
    seen.add(id);
    return { id, product, size, qty, price: prices[product.kind] };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  return { lines, subtotal, ...totals(subtotal) };
}
