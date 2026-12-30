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
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    function show(){ dialog.current?.showModal() }
    document.addEventListener("wf-basket",show);
    return ()=>document.removeEventListener("wf-basket",show);
  },[]);
  return <>
    <button className="bag" aria-label={"Warenkorb ("+count+")"} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 8h16l1 13H3L4 8ZM8 10V6a4 4 0 0 1 8 0v4"/></svg>{count}
    </button>
    <dialog ref={dialog} className="drawer" aria-label="Warenkorb" onClick={e=>{
      if(e.target===dialog.current || (e.target as Element).closest("a")) dialog.current?.close()
    }}>
      <div className="drawer-body">
        <button className="close" aria-label="Warenkorb schließen" onClick={()=>dialog.current?.close()}>×</button>
        <p className="text-xs tracking-widest uppercase">Kollektion 01 · Testmodus</p>
        <h2 className="display my-6 text-4xl">Dein Warenkorb</h2>
        <Basket enabled={false} drawer/>
      </div>
    </dialog>
  </>;
}

function fly(source:HTMLElement){
  const bag=document.querySelector(".bag");
  if(!bag||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const start=source.getBoundingClientRect(),end=bag.getBoundingClientRect();
  for(let i=0;i<12;i++){
    const dot=document.createElement("i");
    dot.className="ember-dot";
    document.body.append(dot);
    const x=start.left+start.width/2,y=start.top+18;
    const dx=end.left+end.width/2,dy=end.top+18;
    const move=dot.animate([
      {transform:"translate("+x+"px,"+y+"px)"},
      {transform:"translate("+((x+dx)/2+Math.random()*105-50)+"px,"+((dy+y)/2-55)+"px)",opacity:1},
      {transform:"translate("+dx+"px,"+dy+"px)",opacity:0}
    ],{duration:480+i*20,easing:"ease-in",fill:"both"});
    move.onfinish=()=>dot.remove();
  }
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
    <button className={primary} disabled={!size || full} onClick={e=>{fly(e.currentTarget);add()}}>{full ? "Maximal 10 pro Größe" : !size ? "Bitte Größe wählen" : "In den Warenkorb"}</button>
    <div role="status">{added && <p className="mt-3 text-center">Größe {size} hinzugefügt. <button className="font-bold underline" onClick={()=>document.dispatchEvent(new Event("wf-basket"))}>Zum Warenkorb →</button></p>}</div>
  </div>;
}

export function PayPalReturn({token}: {token: string}) {
  const started = useRef(false);
  const [mail,setMail]=useState<"off"|"accepted"|"pending">("off");
  const [result, setResult] = useState<"checking" | "draft" | "simulation" | "pending" | "error">("checking");
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    finishTest(token).then(ok => { if(ok) setMail(ok.mail); setResult(ok ? ok.draft : "error"); }).catch(() => setResult("error"));
  }, [token]);
  useEffect(() => {
    if (result !== "checking" && result !== "pending") window.history.replaceState(null, "", "/warenkorb");
  }, [result]);
  return <div className={"mb-6 rounded-xl p-5 " + (result === "error" ? "bg-[#fce6da]" : "bg-[#e6efcc]")} role="status">
    <strong>{result === "checking" ? "PayPal-Testzahlung wird geprüft …" :
      result==="draft"?"PayPal-Test bestätigt · Printful-Entwurf gespeichert.":result==="simulation"?"PayPal-Test bestätigt · keine Übermittlung an Printful.":result==="pending"?"PayPal-Test bestätigt. Entwurf unklar. Prüfe Printful und lade diese Seite bei Bedarf neu.":"Test fehlgeschlagen. Prüfe Testkonto, deutsche Lieferadresse und Verfügbarkeit."}</strong>
    {mail==="accepted" && <p>Der Versanddienst hat die Testbestätigung angenommen.</p>}
    {mail==="pending" && <p>Versand der Testbestätigung unklar. Prüfe in Outlook den Ordner „Gesendet“. Bitte nicht erneut bezahlen.</p>}
    <p>Es wurde kein Geld abgebucht und keine Bestellung ausgelöst. Dein Testwarenkorb bleibt erhalten.</p>
  </div>;
}

export function Basket({enabled,drawer=false}: {enabled: boolean;drawer?:boolean}) {
  const [checked,setChecked]=useState("");
  const demo = process.env.NEXT_PUBLIC_WF_PREVIEW==="yes";
  const items = useItems();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const {lines, subtotal, shipping, total} = calculate(items);
  const review = JSON.stringify(items);
  const tested = checked===review;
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
      {drawer ? <Link className={primary+" wf-check"} href="/warenkorb">Bestellung prüfen →</Link> :
        <section className="wf-order">
          <h3>Dein Probelauf</h3>
          <p>Lieferland Deutschland · Standardversand</p>
          <p>Keine echte Zahlung, kein Druck und kein Versand.</p>
          {enabled ? <>
            <p>Nur mit einem PayPal-Sandbox-Konto und einer fiktiven deutschen Lieferadresse testen. Für freigegebene Testkonten kann ein Entwurf bei Printful entstehen. <Link className="underline" href="/datenschutz#paypal">Datenschutz</Link></p>
            <button className={primary} disabled={busy} onClick={pay}>{busy?"Weiter zur Sandbox …":"Mit PayPal testen"}</button>
          </> : <>
            <p>{demo?"Diese Vorschau arbeitet mit Mustergrößen.":"Die externe Testkasse ist noch nicht verbunden."} Der Probelauf prüft nur deine Auswahl und die Berechnung im Browser.</p>
            <button className={primary} onClick={()=>setChecked(tested?"":review)}>{tested?"Prüfung schließen":"Warenkorb testen"}</button>
            {tested&&<div role="status" className="wf-receipt">
              <strong>✓ Beträge geprüft</strong>
              {lines.map(l=><p key={l.id}>{l.qty} × {l.product.type} · Schwarz · {l.size} — {money(l.price*l.qty)}</p>)}
              <p>Versand {money(shipping)} · Gesamt {money(total)}</p>
              <p>Verfügbarkeit und Zahlung wurden nicht geprüft. Keine Daten an PayPal oder Printful gesendet.</p>
            </div>}
          </>}
        </section>}
      {error && <p role="alert">Die Testkasse ist gerade nicht erreichbar. Dein Warenkorb bleibt erhalten.</p>}
    </aside>
  </div>;
}
