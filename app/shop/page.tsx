import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";
import { priceFor, shippingNote } from "@/data/shop";
import { ProductPreview } from "@/components/product-preview";

export const metadata: Metadata = {
  title: "Streetwear",
  description: "Die kommende Wachstumsfeuer Kollektion: Shirts, Hoodies und Tanktops für deinen Weg.",
};

export default function ShopPage() {
  return (
    <main>
      <section className="bg-[#171b19] px-5 py-20 text-[#f8f6f0] sm:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="mb-6 text-xs font-bold uppercase tracking-[.25em] text-[#c7e76c]">Wachstumsfeuer / Streetwear</p>
          <h1 className="max-w-4xl text-5xl font-black uppercase leading-[.95] tracking-tight sm:text-7xl">Trag, wofür du stehst.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">Für deinen Weg. Für deine Ziele. Für die Arbeit, die niemand sieht.</p>
          <a href="#kollektion" className="mt-8 inline-block rounded-full bg-[#c7e76c] px-6 py-3 font-bold text-[#15201c]">Kollektion entdecken ↓</a>
        </div>
      </section>
      <section id="kollektion" className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d8613b]">In Vorbereitung</p>
          <h2 className="mt-3 text-4xl font-black uppercase sm:text-5xl">Die erste Kollektion.</h2>
          <p className="mt-5 max-w-2xl leading-7 text-black/65">Drei Ideen, ein gemeinsamer Antrieb. Die Kollektion entsteht gerade – Designs und Produkte sind noch nicht erhältlich.</p>
          <p className="mt-4 border-l-2 border-[#244d3e] pl-4 text-sm font-semibold leading-6 text-[#244d3e]">{shippingNote}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {products.map((piece) => (
              <article key={piece.type} className="overflow-hidden bg-white">
                <ProductPreview product={piece} />
                <div className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="mb-0 text-2xl font-bold">{piece.type}</h3>
                    <span className="text-xl font-bold text-[#244d3e]">{priceFor(piece.kind)}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-black/60">{piece.detail}</p>
                  <Link href={`/shop/${piece.slug}`} className="mt-4 inline-block text-sm font-bold text-[#244d3e] underline">Motiv und Größen ansehen →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#eee8dc] px-5 py-16"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#d8613b]">Mehr in Planung</p><h2 className="display mt-3 text-4xl font-bold">Gedanken, die bleiben.</h2><p className="mt-5 max-w-2xl leading-8 text-black/65">Neben Streetwear sind auch Poster und ein eigenes Journal geplant. Hier wächst Schritt für Schritt mehr als eine Kollektion.</p><Link href="/buecher" className="mt-5 inline-block font-bold underline">Bis dahin Bücher entdecken →</Link></div></section>
    </main>
  );
}
