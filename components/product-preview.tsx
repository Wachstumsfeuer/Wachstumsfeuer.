import type { Product } from "@/data/products";

export function ProductPreview({ product, side = "front" }: { product: Product; side?: "front" | "back" }) {
  const shape = product.kind === "tank"
    ? "M130 30 L165 18 Q200 57 235 18 L270 30 Q270 93 305 105 L290 150 L285 345 L115 345 L110 150 L95 105 Q130 93 130 30 Z"
    : product.kind === "hoodie"
    ? "M145 39 Q151 5 200 5 Q249 5 255 39 L302 62 L349 129 L320 158 L304 146 L305 338 Q200 356 95 338 L96 146 L80 158 L51 129 L98 62 Z"
    : "M153 27 Q200 52 247 27 L297 47 L347 113 L314 145 L286 126 L286 340 L114 340 L114 126 L86 145 L53 113 L103 47 Z";
  const lines = (side === "back" ? product.back : product.front)?.split("|") ?? [];
  return (
    <figure className="m-0 bg-[#e9e7e1] p-4">
      <svg viewBox="0 0 400 380" role="img" aria-label={`${product.type}, ${side === "front" ? "Vorderseite" : "Rückseite"}: ${lines.join(" ")}`} className="mx-auto block w-full max-w-sm">
        <path d={shape} fill="#20211f" stroke="#343633" strokeWidth="3" />
        {product.kind === "hoodie" && <path d="M145 39 Q200 76 255 39 Q248 13 200 10 Q152 13 145 39" fill="#292a28" stroke="#383a37" strokeWidth="3" />}
        <text x={side === "front" ? "245" : "200"} y={side === "front" ? "120" : "124"} textAnchor="middle" fill="#fafaf7" fontFamily="Arial, sans-serif" fontWeight="700" fontSize={side === "front" ? (product.kind === "shirt" ? "9" : "8") : "15"}>
          {lines.map((line, index) => <tspan key={index} x={side === "front" ? "245" : "200"} dy={index === 0 ? 0 : side === "front" ? 12 : 22}>{line}</tspan>)}
        </text>
      </svg>
      <figcaption className="text-center text-xs font-bold uppercase tracking-[.15em] text-black/55">{side === "front" ? "Vorderseite" : "Rückseite"} · Illustration</figcaption>
    </figure>
  );
}

