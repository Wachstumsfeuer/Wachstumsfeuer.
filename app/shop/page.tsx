import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { Collection } from "@/components/collection";

export const metadata = {
  title: "Streetwear – Kollektion 01",
  description: "Schwarze Unisex-Streetwear von Wachstumsfeuer. Entdecke T-Shirt, Hoodie und Tanktop mit weißen Prints.",
};

export default function ShopPage() {
  const hoodie = products.find(p => p.kind === "hoodie")!;
  return <main>
    <section className="relative overflow-hidden bg-[#172e26] text-[#faf9f2]">
      <div className="mx-auto grid max-w-6xl items-center px-5 md:grid-cols-2">
        <div className="relative z-10 pt-10 md:py-16">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-[#c7e76c]"><span className="h-px w-9 bg-current"/>Streetwear / Kollektion 01</p>
          <h1 className="mb-5 text-[clamp(2.6rem,6.6vw,5.6rem)] font-black uppercase leading-[.94] tracking-[-.065em]">Trag, wofür<br/>du <em className="text-[#c7e76c]">stehst.</em></h1>
          <p className="mt-5 max-w-sm leading-6 text-white/80">Schwarz mit weißem Print. Drei Unisex-Styles für den Alltag und das Training.</p>
          <a href="#kollektion" className="mt-7 inline-flex items-center gap-6 rounded-full bg-[#c7e76c] px-6 py-3 text-sm font-bold hover:bg-white" style={{color:"#15201c"}}>Kollektion ansehen <span aria-hidden="true">↓</span></a>
        </div>
        <Link href={"/shop/"+hoodie.slug} aria-label="Hoodie Nobody Cares. Just Win. ansehen" className="turntable group relative isolate mx-auto flex aspect-[1.14] w-full max-w-[500px] items-center justify-center">
          <div className="absolute -z-10 aspect-square w-[72%] rounded-full bg-[#c7e76c]"/>
          <svg aria-hidden="true" className="pointer-events-none absolute -z-10 w-[145%] opacity-30" viewBox="0 0 640 480" fill="none" stroke="#efaa62" strokeWidth=".7">
            {Array.from({length:16},(_,i)=><ellipse key={i} cx="320" cy="240" rx={228+i*9} ry={109+i*8} transform="rotate(-27 320 240)"/>)}
          </svg>
          <div className="rotation"><Image width={1000} height={1000} src="/mockups/hoodie-front.webp" alt="Vorderseite des Hoodies" className="front" /><Image priority width={1000} height={1000} sizes="(max-width: 760px) 84vw, 460px" src="/mockups/hoodie-back.webp" alt="Schwarzer Hoodie mit weißem Rückenprint" className="back"/></div>
        </Link>
      </div>
    </section>
    <section id="kollektion" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#aa4624]">Vorschau · Noch nicht erhältlich</p>
          <h2 className="text-4xl font-black tracking-[-.055em] sm:text-5xl">Die Kollektion</h2></div>
        <p className="text-sm text-black/70">Versand in Deutschland 4,90 € · <strong>Gratis ab 69 €</strong></p>
      </div>
      <Collection />
      <div className="mt-14 border-t border-black/15 pt-7 text-sm leading-6 text-black/70">Du kannst schon Größen auswählen und den Warenkorb testen. Die Bilder sind digitale Vorschauen. Der fertige Druck kann leicht abweichen.</div>
    </section>
  </main>;
}
