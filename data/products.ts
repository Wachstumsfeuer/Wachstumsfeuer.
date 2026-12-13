export type Product = {
  slug: string;
  type: string;
  quote: string;
  detail: string;
  color: string;
  description: string;
  front: string;
  back?: string;
  kind: "shirt" | "hoodie" | "tank";
  purchaseUrl?: string;
};

// Preise, Größen, Materialien und Kauflinks ergänzen, sobald der Anbieter feststeht.
export const products: Product[] = [
  { slug: "dont-cheat-yourself-shirt", kind: "shirt", type: "T-Shirt", quote: "DON’T CHEAT YOURSELF.", front: "DON’T CHEAT|YOURSELF.", detail: "Für die Tage, an denen niemand zusieht.", color: "#292b28", description: "Schwarzes klassisches Shirt mit kleinem weißem Brustdruck. Das Muster basiert auf dem Gildan 5000." },
  { slug: "nobody-cares-hoodie", kind: "hoodie", type: "Hoodie", quote: "NOBODY CARES. JUST WIN.", front: "WACHSTUMSFEUER", back: "NOBODY CARES.|JUST WIN.", detail: "Bleib bei dir. Geh deinen Weg.", color: "#44433e", description: "Schwarzer Hoodie mit dezentem Marken-Schriftzug vorne und einem starken Statement auf dem Rücken." },
  { slug: "winning-tanktop", kind: "tank", type: "Tanktop", quote: "THE ONLY OPTION IS WINNING.", front: "WACHSTUMSFEUER", back: "THE ONLY OPTION|IS|WINNING.", detail: "Ein Reminder für Training und Alltag.", color: "#55544d", description: "Schwarzes Tanktop mit kleinem Marken-Schriftzug vorne und einem Motiv auf dem Rücken." },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

