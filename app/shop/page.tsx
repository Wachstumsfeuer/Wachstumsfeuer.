import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Streetwear",
  description: "Die kommende Wachstumsfeuer Kollektion: Shirts, Hoodies und Tanktops für deinen Weg.",
};

const pieces = [
  { type: "T-Shirt", quote: "DON’T CHEAT YOURSELF.", detail: "Für die Tage, an denen niemand zusieht.", color: "#292b28" },
  { type: "Hoodie", quote: "NOBODY CARES. JUST WIN.", detail: "Bleib bei dir. Geh deinen Weg.", color: "#44433e" },
  { type: "Tanktop", quote: "THE ONLY OPTION IS WINNING.", detail: "Ein Reminder für Training und Alltag.", color: "#55544d" },
];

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
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pieces.map((piece) => (
              <article key={piece.type} className="overflow-hidden bg-white">
                <div className="flex min-h-80 flex-col justify-between p-7 text-white" style={{ backgroundColor: piece.color }}>
                  <span className="text-xs font-bold uppercase tracking-[.2em] text-white/60">{piece.type} / Konzept</span>
                  <p className="max-w-[13ch] text-4xl font-black leading-none tracking-tight">{piece.quote}</p>
                  <span className="text-xs font-bold uppercase tracking-[.2em] text-[#c7e76c]">Wachstumsfeuer</span>
                </div>
                <div className="p-6"><div className="flex items-center justify-between gap-3"><h3 className="mb-0 text-2xl font-bold">{piece.type}</h3><span className="rounded-full bg-[#eee8dc] px-3 py-1 text-xs font-bold">Coming soon</span></div><p className="mb-0 mt-3 text-sm leading-6 text-black/60">{piece.detail}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#eee8dc] px-5 py-16"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#d8613b]">Mehr in Planung</p><h2 className="display mt-3 text-4xl font-bold">Gedanken, die bleiben.</h2><p className="mt-5 max-w-2xl leading-8 text-black/65">Neben Streetwear sind auch Poster und ein eigenes Journal geplant. Hier wächst Schritt für Schritt mehr als eine Kollektion.</p><Link href="/buecher" className="mt-5 inline-block font-bold underline">Bis dahin Bücher entdecken →</Link></div></section>
    </main>
  );
}
