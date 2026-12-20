"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import type { Product } from "@/data/products";
import { looksFor } from "@/data/looks";
import { AiLabel } from "./ai-label";

export function Gallery({product}: {product: Product}) {
  const {lifestyle, worn, flat} = looksFor(product);
  const pictures = [...lifestyle, ...worn, ...flat];
  const [selected, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = pictures[selected];
  const step = (delta: number) => select(i => (i + delta + pictures.length) % pictures.length);

  return <section className="min-w-0" aria-label="Produktgalerie" onKeyDown={e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      step(e.key === "ArrowLeft" ? -1 : 1);
    }
  }}>
    <button className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl bg-[#ebe9e2]"
      aria-label={active.label + " vergrößern"} onClick={() => dialog.current?.showModal()}>
      <Image key={active.src} priority={selected === 0} src={active.src} width={1200} height={1200}
        sizes="(max-width: 767px) 90vw, 540px" alt={active.alt}
        className={"aspect-square w-full object-contain" + (active.worn ? "" : " p-[6%]")}/>
      <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-white text-2xl" aria-hidden="true">+</span>
    </button>
    <div className="my-3 flex items-center justify-between gap-2 text-sm">
      <p aria-live="polite" className="font-bold">{active.generated ? <AiLabel /> : active.label}</p>
      <span className="shrink-0 font-mono text-xs text-black/60">{selected + 1} / {pictures.length}</span>
    </div>
    <div className="flex items-start gap-2 sm:gap-3" role="group" aria-label="Bild auswählen">
      {pictures.map((pic,i) =>
        <button key={pic.src} aria-pressed={selected === i} aria-label={pic.label}
          className="group min-w-0 max-w-24 flex-1 cursor-pointer"
          onClick={() => select(i)}>
          <Image width={120} height={120} sizes="96px" src={pic.src} alt=""
            className={"aspect-square w-full rounded-lg border-2 border-transparent bg-[#ebe9e2] object-contain group-hover:border-black/40 group-aria-pressed:border-[#244d3e] group-aria-pressed:ring-2 group-aria-pressed:ring-[#c7e76c]" + (pic.worn ? "" : " p-1")}/>
          {pic.generated && <span className="block pt-1"><AiLabel compact /></span>}
        </button>
      )}
    </div>
    <dialog aria-label={"Großansicht " + product.type} ref={dialog}
      className="m-auto w-[min(96vw,1000px)] max-h-[95dvh] rounded-xl bg-[#ebe9e2] backdrop:bg-black/75"
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 bg-[#f8f6f0] px-3 py-2 text-sm font-bold">
        <p aria-live="polite">{active.generated ? "Lifestyle" : active.label}</p>
        <button className="min-h-11 shrink-0 cursor-pointer rounded-full px-3 hover:bg-[#ebe9e2]" onClick={() => dialog.current?.close()}>Schließen ×</button>
      </div>
      <div className="relative">
        <Image key={active.src} src={active.src} width={1400} height={1400} sizes="(max-width: 1000px) 96vw, 1000px"
          alt={active.alt} className="mx-auto max-h-[calc(95dvh-6rem)] w-full object-contain"/>
        {[-1,1].map(delta =>
          <button key={delta} aria-label={delta < 0 ? "Vorheriges Bild" : "Nächstes Bild"}
            className={"absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-xl shadow-sm hover:bg-[#c7e76c] " + (delta < 0 ? "left-2" : "right-2")}
            onClick={() => step(delta)}>{delta < 0 ? "←" : "→"}</button>
        )}
      </div>
      {active.generated && <div className="bg-[#f8f6f0] py-2"><AiLabel /></div>}
    </dialog>
  </section>;
}
