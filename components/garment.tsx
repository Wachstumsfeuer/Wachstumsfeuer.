"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import type { Product } from "@/data/products";

export function Gallery({product:p}:{product:Product}) {
  const [back, setBack] = useState(Boolean(p.back));
  const dialog = useRef<HTMLDialogElement>(null);
  const label = back ? "Rückseite" : "Vorderseite";
  const src = "/mockups/"+p.kind+(back?"-back":"-front")+".webp";
  const alt = p.type+" in Schwarz · "+label;
  return <div>
    <button className="relative block w-full cursor-zoom-in rounded-2xl bg-[#ebe9e2] p-[6%]" aria-label={label+" vergrößern"} onClick={()=>dialog.current?.showModal()}>
      <Image priority src={src} width={1200} height={1200} sizes="(max-width: 767px) 90vw, 540px" alt={alt} className="aspect-square w-full object-contain"/>
      <span className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-white text-2xl">+</span>
    </button>
    {p.back && <div className="mt-3 flex justify-center gap-2">{[false,true].map(b=>
      <button key={String(b)} aria-pressed={b===back} onClick={()=>setBack(b)} className="cursor-pointer rounded-full border border-black/15 px-5 py-3 text-sm font-bold aria-pressed:bg-[#15201c] aria-pressed:text-white">{b?"Rückseite":"Vorderseite"}</button>)}</div>}
    <dialog aria-label={alt} ref={dialog} className="m-auto max-h-[95dvh] w-[96vw] rounded-xl bg-[#ebe9e2] backdrop:bg-black/70" onClick={()=>dialog.current?.close()}>
      <button className="sticky left-3 top-3 rounded-full bg-white px-5 py-3 font-bold">Schließen ×</button>
      <Image src={src} width={1200} height={1200} alt={alt} className="mx-auto w-full max-w-[1000px] cursor-zoom-out"/>
    </dialog>
  </div>
}
