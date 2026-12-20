import { Basket } from "@/components/basket";
import { testEnabled } from "./checkout";

export const metadata = { title: "Warenkorb", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function CartPage({ searchParams }: { searchParams: Promise<{test?: string}> }) {
  return <main className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
    <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-[#b54a27]">Streetwear / Vorschau</p>
    <h1 className="mb-8 text-4xl font-black uppercase sm:text-6xl">Dein Warenkorb</h1>
    {(await searchParams).test === "zurueck" && <p className="mb-6 bg-[#e6efcc] p-4">Zurück aus dem Testmodus. Es wurde keine echte Bestellung ausgelöst.</p>}
    <Basket enabled={await testEnabled()} />
  </main>;
}
