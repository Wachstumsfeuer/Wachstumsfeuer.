import { Basket, PayPalReturn } from "@/components/basket";
import { testEnabled } from "./checkout";

export const metadata = { title: "Warenkorb", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function CartPage({ searchParams }: { searchParams: Promise<{test?: string; token?: string}> }) {
  const { test, token } = await searchParams;
  const enabled = await testEnabled();
  return <main className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
    <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-[#b54a27]">Streetwear / Vorschau</p>
    <h1 className="mb-8 text-4xl font-black uppercase sm:text-6xl">Dein Warenkorb</h1>
    {test === "abbruch" && <p className="mb-6 rounded-xl bg-[#eee8dc] p-5" role="status">PayPal-Test abgebrochen. Dein Warenkorb bleibt erhalten.</p>}
    {enabled && test === "paypal" && <PayPalReturn token={typeof token === "string" ? token : ""} />}
    <Basket enabled={enabled} />
  </main>;
}
