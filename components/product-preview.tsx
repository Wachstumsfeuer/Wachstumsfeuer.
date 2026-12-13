import Image from "next/image";
import type { Product } from "@/data/products";

export function ProductPreview({ product, side = "front" }: { product: Product; side?: "front" | "back" }) {
  return (
    <figure className="m-0 bg-[#e9e7e1] p-4">
      <Image src={`/mockups/${product.kind}-${side}.webp`} width={1200} height={1200} alt={`${product.type} in Schwarz – ${side === "front" ? "Vorderseite" : "Rückseite"}`} className="mx-auto aspect-square w-full object-contain" />
      <figcaption className="text-center text-xs font-bold uppercase tracking-[.15em] text-black/55">{side === "front" ? "Vorderseite" : "Rückseite"} · Produktvorschau</figcaption>
    </figure>
  );
}

