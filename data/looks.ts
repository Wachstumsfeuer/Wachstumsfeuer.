import type { Product } from "./products";

type View = "front" | "back" | "side";
const labels = { front: "Vorderseite", back: "Rückseite", side: "Seitenansicht" };

export function looksFor(product: Product) {
  function look(view: View, worn: boolean) {
    const label = (worn ? "Am Model" : "Produkt") + " · " + labels[view];
    return {
      src: "/mockups/" + product.kind + "-" + view + (worn ? "-model" : "") + ".webp",
      alt: product.type + " in Schwarz · " + label,
      label,
      worn,
    };
  }
  const main = product.back ? "back" : "front";
  const worn = [look(main, true), look(product.back ? "front" : "side", true)];
  const flat = [look(main, false)];
  if (product.back) flat.push(look("front", false));
  return { worn, flat };
}
