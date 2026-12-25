"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { checkout, finishTest } from "@/app/warenkorb/checkout";
import { calculate, type Item } from "@/data/cart";
import { freeFrom, money } from "@/data/shop";

const key = "wf-cart-v1";
let cache: Item[] | undefined;
const empty: Item[] = [];
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}
function read() {
  if (cache) return cache;
  try {
    const data = JSON.parse(sessionStorage.getItem(key) || "[]");
    calculate(data);
    cache = data;
  } catch { cache = empty; }
  return cache || empty;
}
function save(items: Item[]) {
  cache = items;
  try {
    if (items.length) sessionStorage.setItem(key, JSON.stringify(items));
    else sessionStorage.removeItem(key);
  } catch { /* Use memory when storage is disabled. */ }
  listeners.forEach(fn => fn());
}
function useItems() { return useSyncExternalStore(subscribe, read, () => empty); }
const primary = "block w-full rounded-full bg-[#244d3e] px-5 py-3 text-center font-bold text-white disabled:bg-[#dfe3dd] disabled:text-[#354339] enabled:cursor-pointer enabled:hover:bg-[#15201c]";
export function BasketLink() {
  const count = useItems().reduce((sum, item) => sum + item.qty, 0);
  return <Link href="/warenkorb" className="rounded-full bg-[#e6efcc] px-3 py-2 font-bold">Warenkorb ({count})</Link>;
}

export function AddItem({ slug, sizes }: { slug: string; sizes: string[] }) {
  const items = useItems();
  const [size, choose] = useState("");
  const [added, confirm] = useState(false);
  const match = items.find(item => item.slug === slug && item.size === size);
  const full = match?.qty === 10;
  function add() {
    if (!size || full) return;
    save(match ? items.map(item => item === match ? {...item, qty: item.qty+1} : item)
               : [...items, {slug, size, qty: 1}]);
    confirm(true);
  }
  return <div className="mt-5">
    <fieldset><legend className="mb-2 font-bold">Schwarz · Größe wählen</legend>
      <div className="mb-4 flex flex-wrap gap-2">{sizes.map(s =>
        <button key={s} aria-pressed={size === s} onClick={() => {choose(s); confirm(false);}}
          className="min-h-11 min-w-11 cursor-pointer hover:border-black rounded-lg border border-black/20 px-3 py-2 font-bold aria-pressed:bg-[#15201c] aria-pressed:text-white">{s}</button>)}</div>
    </fieldset>
    <button className={primary} disabled={!size || full} onClick={add}>{full ? "Maximal 10 pro Größe" : !size ? "Bitte Größe wählen" : "In den Warenkorb"}</button>
    <div role="status">{added && <p className="mt-3 text-center">Größe {size} hinzugefügt. <Link className="font-bold underline" href="/warenkorb">Zum Warenkorb →</Link></p>}</div>
  </div>;
}

export function PayPalReturn({token}: {token: string}) {
  const started = useRef(false);
  const [result, setResult] = useState<"checking" | "ok" | "error">("checking");
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    finishTest(token).then(ok => setResult(ok ? "ok" : "error")).catch(() => setResult("error"));
  }, [token]);
  useEffect(() => {
    if (result !== "checking") window.history.replaceState(null, "", "/warenkorb");
  }, [result]);
  return <div className={"mb-6 rounded-xl p-5 " + (result === "error" ? "bg-[#fce6da]" : "bg-[#e6efcc]")} role="status">
    <strong>{result === "checking" ? "PayPal-Testzahlung wird geprüft …" :
      result === "ok" ? "PayPal hat die Testzahlung bestätigt." : "Die Testzahlung konnte nicht bestätigt werden."}</strong>
    <p>Es wurde kein Geld abgebucht und keine Bestellung ausgelöst. Dein Testwarenkorb bleibt erhalten.</p>
  </div>;
}

export function Basket({enabled}: {enabled: boolean}) {
  const items = useItems();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const {lines, subtotal, shipping, total} = calculate(items);
  useEffect(() => {
    const resume = () => setBusy(false);
    window.addEventListener("pageshow", resume);
    return () => window.removeEventListener("pageshow", resume);
  }, []);
  function update(index: number, qty: number) {
    save(items.map((item, i) => i === index ? {...item, qty} : item).filter(item => item.qty > 0));
  }
  async function pay() {
    setBusy(true);
    setError(false);
    try {
      const url = await checkout(items);
      if (url) { window.location.assign(url); return; }
    } catch { /* Show the same message for network failures. */ }
    setError(true);
    setBusy(false);
  }
  const shop = <Link className="inline-block py-5 font-bold underline" href="/shop#kollektion">← Zur Kollektion</Link>;
  if (!items.length) return <div><p>Dein Warenkorb ist noch leer.</p><p className="mt-3 text-sm text-black/65">Wähle in der Kollektion ein Motiv und deine Größe aus.</p>{shop}</div>;
  return <div className="grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
    <div>{lines.map(({id, product, size, qty, price}, i) =>
      <article key={id} className="flex items-start gap-4 border-t border-black/15 py-6">
        <Image src={"/mockups/" + product.kind + (product.back ? "-back.webp" : "-front.webp")} alt="" width={128} height={128} className="w-20 rounded-lg bg-[#e9e7e1] sm:w-32"/>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap justify-between gap-2 font-bold">
            <Link href={"/shop/" + product.slug}>{product.type}</Link><span>{money(price * qty)}</span>
          </div>
          <p className="mt-1 text-xs font-bold">{product.quote}</p>
          <p className="my-2 text-sm text-black/65">Schwarz · {size} · {money(price)} pro Stück</p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-black/20">
              <button className="size-10 disabled:opacity-30" disabled={busy || qty <= 1} aria-label={product.type + " " + size + " weniger"} onClick={()=>update(i, qty-1)}>−</button>
              <span>{qty}</span>
              <button className="size-10 disabled:opacity-30" disabled={busy || qty >= 10} aria-label={product.type + " " + size + " mehr"} onClick={()=>update(i, qty+1)}>+</button>
            </div>
            <button disabled={busy} className="text-sm underline" onClick={()=>update(i,0)}>Entfernen</button>
          </div>
        </div>
      </article>)}{shop}</div>
    <aside className="rounded-2xl bg-white p-6 sm:p-8">
      <h2 className="mb-5 text-2xl font-bold">Übersicht</h2>
      <div aria-live="polite">
        <p className="flex justify-between">Warenwert <span>{money(subtotal)}</span></p>
        <p className="mt-2 flex justify-between">Versand in Deutschland <span>{shipping ? money(shipping) : "Gratis"}</span></p>
        <div className="my-5"><div className="mb-2 h-2 overflow-hidden rounded-full bg-[#ebe9e2]"><div className="h-full rounded-full bg-[#547733] motion-safe:transition-all" style={{width:Math.min(100,subtotal/freeFrom*100)+"%"}} /></div><p className="text-sm text-[#244d3e]">{shipping ? "Noch " + money(freeFrom - subtotal) + " bis zum Gratisversand." : "Du erhältst kostenlosen Versand."}</p></div>
        <p className="mb-6 flex justify-between border-t border-black/15 pt-5 text-xl font-bold">Gesamt <span>{money(total)}</span></p>
      </div>
      <button className={primary} disabled={!enabled || busy} onClick={pay}>{busy ? "Weiter zur PayPal-Sandbox …" : enabled ? "Mit PayPal testen" : "Testkasse in Vorbereitung"}</button>
      <p className="mt-3 text-sm text-black/65">Kein echter Kauf oder Versand. {enabled && <>Verwende nur ein PayPal-Sandbox-Käuferkonto. Beim Klick wird ein Testvorgang bei PayPal erstellt. <Link className="underline" href="/datenschutz#paypal">Mehr zum Datenschutz</Link></>}</p>
      {error && <p role="alert">Die Testkasse ist gerade nicht erreichbar. Dein Warenkorb bleibt erhalten.</p>}
    </aside>
  </div>;
}
