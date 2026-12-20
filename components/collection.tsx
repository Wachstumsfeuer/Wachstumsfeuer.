"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { priceFor, sizesFor } from "@/data/shop";
import { looksFor } from "@/data/looks";

const views = [
  { key: "lifestyle", label: "Lifestyle" },
  { key: "worn", label: "Am Model" },
  { key: "flat", label: "Produkt" },
] as const;

export function Collection() {
  const [view, setView] = useState<(typeof views)[number]["key"]>("lifestyle");
  return <>
    <div role="group" aria-label="Ansicht der Kollektion" className="mt-6 grid w-full max-w-[22rem] grid-cols-3 rounded-full border border-black/10 bg-[#ebe9e2] p-1">
      {views.map(({key, label}) =>
        <button key={key} type="button" aria-pressed={view === key}
          onClick={() => setView(key)}
          className="min-h-11 cursor-pointer rounded-full px-1 text-sm font-bold aria-pressed:bg-[#172e26] aria-pressed:text-white">
          {label}
        </button>
      )}
    </div>
    <div className="mt-5 grid gap-x-5 gap-y-10 md:grid-cols-3">
      {products.map((p, i) => {
        const pic = looksFor(p)[view][0];
        return <Link key={p.slug} href={"/shop/"+p.slug} className="group block">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-[#ebe9e2]">
            <Image key={pic.src} width={1000} height={1000} sizes="(max-width: 767px) 90vw, 360px"
              src={pic.src} alt={pic.alt}
              className={"aspect-square w-full object-contain motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" + (pic.worn ? "" : " p-[10%]")}/>
            <span aria-hidden="true" className="absolute left-3 top-3 rounded-full bg-[#f8f6f0]/90 px-2.5 py-1 font-mono text-xs">0{i+1}</span>
            {view === "lifestyle" && <span aria-hidden="true" className="absolute bottom-4 left-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white">KI-generierte Szene</span>}
            <span aria-hidden="true" className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-white text-xl group-hover:bg-[#c7e76c]">↗</span>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2"><h3 className="text-2xl font-bold">{p.type}</h3><strong>{priceFor(p.kind)}</strong></div>
          <p className="pt-1 text-sm font-bold">{p.quote}</p>
          <p className="flex items-center gap-2 pt-3 text-sm text-black/65"><span className="size-3 rounded-full bg-black"/>Schwarz · {sizesFor(p.kind)[0]} – 2XL</p>
        </Link>;
      })}
    </div>
  </>;
}
