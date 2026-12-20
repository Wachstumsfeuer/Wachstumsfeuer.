import type { Product } from "./products";

type View = "front" | "back" | "side";
const labels = { front: "Vorderseite", back: "Rückseite", side: "Seitenansicht" };
const scenes = {
  shirt: "Mann im schwarzen T-Shirt mit kleinem Brustprint vor einem Café",
  hoodie: "Frau im schwarzen Hoodie mit weißem Rückenprint am Fluss bei Sonnenuntergang",
  tank: "Mann im schwarzen Tanktop mit weißem Rückenprint beim Hanteltraining",
};

export function looksFor(product: Product) {
  function look(view: View, worn: boolean) {
    const label = (worn ? "Am Model" : "Produkt") + " · " + labels[view];
    return {
      src: "/mockups/" + product.kind + "-" + view + (worn ? "-model" : "") + ".webp",
      alt: product.type + " in Schwarz · " + label,
      label,
      worn,
      generated: false,
    };
  }
  const lifestyle = [{
    src: "/mockups/" + product.kind + "-lifestyle.webp",
    alt: scenes[product.kind] + " · KI-generierte Szene",
    label: "Lifestyle · KI-generierte Szene",
    worn: true,
    generated: true,
  }];
  const main = product.back ? "back" : "front";
  const worn = [look(main, true), look(product.back ? "front" : "side", true)];
  const flat = [look(main, false)];
  if (product.back) flat.push(look("front", false));
  return { lifestyle, worn, flat };
}
