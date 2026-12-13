export type Product = {
  slug: string;
  type: string;
  quote: string;
  detail: string;
  color: string;
  description: string;
  purchaseUrl?: string;
};

// Preise, Größen, Materialien und Kauflinks ergänzen, sobald der Anbieter feststeht.
export const products: Product[] = [
  { slug: "dont-cheat-yourself-shirt", type: "T-Shirt", quote: "DON’T CHEAT YOURSELF.", detail: "Für die Tage, an denen niemand zusieht.", color: "#292b28", description: "Ein Statement für Ehrlichkeit mit dir selbst – beim Training und im Alltag." },
  { slug: "nobody-cares-hoodie", type: "Hoodie", quote: "NOBODY CARES. JUST WIN.", detail: "Bleib bei dir. Geh deinen Weg.", color: "#44433e", description: "Ein klarer Reminder, dich auf deinen eigenen Weg und deine Ziele zu konzentrieren." },
  { slug: "winning-tanktop", type: "Tanktop", quote: "THE ONLY OPTION IS WINNING.", detail: "Ein Reminder für Training und Alltag.", color: "#55544d", description: "Ein Motiv für Menschen, die sich immer wieder neuen Herausforderungen stellen." },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

