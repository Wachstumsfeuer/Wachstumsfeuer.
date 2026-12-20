import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { priceFor, sizesFor } from "@/data/shop";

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
        <Link href={"/shop/"+hoodie.slug} aria-label="Hoodie Nobody Cares. Just Win. ansehen" className="group relative isolate mx-auto flex aspect-[1.14] w-full max-w-[500px] items-center justify-center">
          <div className="absolute -z-10 aspect-square w-[72%] rounded-full bg-[#c7e76c]"/>
          <svg aria-hidden="true" className="pointer-events-none absolute -z-10 w-[145%] opacity-30" viewBox="0 0 640 480" fill="none" stroke="#bfd49d" strokeWidth=".7">
            {Array.from({length:16},(_,i)=><ellipse key={i} cx="320" cy="240" rx={228+i*9} ry={109+i*8} transform="rotate(-27 320 240)"/>)}
          </svg>
          <Image priority width={1000} height={1000} sizes="(max-width: 760px) 84vw, 460px" src="/mockups/hoodie-back.webp" alt="Schwarzer Hoodie mit weißem Rückenprint" className="w-[83%] rotate-[7deg] drop-shadow-2xl motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-0"/>
        </Link>
      </div>
    </section>
    <section id="kollektion" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#aa4624]">Vorschau · Noch nicht erhältlich</p>
          <h2 className="text-4xl font-black tracking-[-.055em] sm:text-5xl">Die Kollektion</h2></div>
        <p className="text-sm text-black/70">Versand in Deutschland 4,90 € · <strong>Gratis ab 69 €</strong></p>
      </div>
      <div className="mt-8 grid gap-x-5 gap-y-10 md:grid-cols-3">
        {products.map((p,i) => <Link key={p.slug} href={"/shop/"+p.slug} className="group block">
          <div className="relative overflow-hidden rounded-xl bg-[#ebe9e2]">
            <span className="absolute left-4 top-4 font-mono text-xs text-black/60">0{i+1}</span>
            <Image width={900} height={900} sizes="(max-width: 767px) 90vw, 360px" src={"/mockups/"+p.kind+(p.back?"-back":"-front")+".webp"} alt={p.type+" · "+(p.back?"Rückseite":"Vorderseite")} className="aspect-square w-full object-contain p-[10%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"/>
            <span aria-hidden="true" className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-white text-xl group-hover:bg-[#c7e76c]">↗</span>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2"><h3 className="text-2xl font-bold">{p.type}</h3><strong>{priceFor(p.kind)}</strong></div>
          <p className="mt-1 pt-1 text-sm font-bold">{p.quote}</p>
          <p className="pt-3 flex items-center gap-2 text-sm text-black/65"><span className="size-3 rounded-full bg-black"/>Schwarz · {sizesFor(p.kind)[0]} – 2XL</p>
        </Link>)}
      </div>
      <div className="mt-14 border-t border-black/15 pt-7 text-sm leading-6 text-black/70">Du kannst schon Größen auswählen und den Warenkorb testen. Die Bilder sind digitale Vorschauen. Der fertige Druck kann leicht abweichen.</div>
    </section>
  </main>;
}
