import { printfulOptions } from "@/data/printful";
import { AddItem } from "@/components/basket";
import { priceFor, shippingNote, sizesFor } from "@/data/shop";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { ProductPreview } from "@/components/product-preview";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: `${product.type} – ${product.quote}`, description: product.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const variants = await printfulOptions(product.kind);
  const options = variants.length ? variants : [{ color: "Schwarz", sizes: sizesFor(product.kind) }];
  return (
    <main className="px-5 py-12 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Link href="/shop" className="text-sm font-bold text-[#244d3e] underline">← Zurück zur Kollektion</Link>
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="grid gap-3 sm:grid-cols-2"><ProductPreview product={product} />{product.back && <ProductPreview product={product} side="back" />}</div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d8613b]">Streetwear / In Vorbereitung</p>
            <h1 className="mt-3 text-5xl font-black uppercase">{product.type}</h1>
            <p className="mt-4 text-xl font-bold">{product.quote}</p>
            <p className="mt-5 text-3xl font-bold text-[#244d3e]">{priceFor(product.kind)}</p>
            <p className="mt-1 max-w-md text-sm leading-6 text-black/70">{shippingNote}</p>
            <p className="mt-6 max-w-lg leading-8 text-black/65">{product.description}</p>
            <div className="mt-8 border-y border-black/10 py-5 text-sm leading-7 text-black/70">
              <p className="mb-1"><strong>Motiv:</strong> Digitale Produktvorschau. Der tatsächliche Druck kann leicht abweichen.</p>
              <AddItem slug={product.slug} sizes={options[0].sizes} />
            </div>
            <p className="mt-4 text-sm">Shop-Vorschau · Kein echter Kauf möglich</p>
          </div>
        </div>
      </div>
    </main>
  );
}
