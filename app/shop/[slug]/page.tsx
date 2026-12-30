import { printfulOptions,ready } from "@/data/printful";
import { AddItem } from "@/components/basket";
import { priceFor, shippingNote, sizesFor } from "@/data/shop";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { Gallery } from "@/components/garment";
import { Fit, Description } from "@/components/fit";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: `${product.type} – ${product.quote}`, description: product.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const variants = await printfulOptions(product.kind);
  const sizes = variants.length ? variants : sizesFor(product.kind);
  return <main className="mx-auto max-w-6xl px-5 py-7 sm:py-10">
    <Link href="/shop#kollektion" className="text-sm font-bold hover:underline">← Zurück zur Kollektion</Link>
    <div className="mt-6 grid items-start gap-8 md:grid-cols-2 lg:gap-16">
      <Gallery key={product.slug} product={product}/>
      <div className="md:py-4">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#aa4624]">Kollektion 01 / Unisex {product.type}</p>
        <h1 className="pt-4 text-4xl font-black leading-[.98] tracking-[-.05em] lg:text-5xl">{product.quote}</h1>
        <p className="pt-5 text-2xl font-bold">{priceFor(product.kind)}</p>
        <p className="pt-1 text-sm leading-6 text-black/65">{shippingNote}</p>
        <Description kind={product.kind}/>
        <AddItem key={product.slug} slug={product.slug} sizes={sizes}/>
        <p className="pt-2 text-center text-xs">{variants.length?"Größen mit Printful abgeglichen":ready(product.kind)?"Verfügbarkeit ungeklärt · nur Anprobe im Testwarenkorb":"Mustergrößen · kein Live-Bestand"}</p>
        <p className="pt-3 text-center text-xs text-black/65">Vorschau · Kein echter Kauf möglich</p>
        <Fit kind={product.kind}/>
      </div>
    </div>
  </main>;
}
