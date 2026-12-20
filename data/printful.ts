import { get } from "node:https";
import { sizesFor } from "./shop";
import type { Product } from "./products";

const keys = {
  shirt: "PRINTFUL_SHIRT_ID",
  tank: "PRINTFUL_TANK_ID",
  hoodie: "PRINTFUL_HOODIE_ID",
};

type Variant = {
  name?: string;
  synced?: boolean;
  is_ignored?: boolean;
  availability_status?: string;
  size?: string;
  color?: string;
  product?: { name?: string };
};
type Detail = {
  sync_product?: { id?: number; is_ignored?: boolean };
  sync_variants?: Variant[];
};

export function optionsFor(data: Detail, id: string) {
  if (String(data.sync_product?.id) !== id || data.sync_product?.is_ignored ||
      !Array.isArray(data.sync_variants)) return [];
  const groups = new Map<string, Set<string>>();
  for (const v of data.sync_variants) {
    if (v.synced !== true || v.is_ignored ||
        (v.availability_status && v.availability_status !== "active")) continue;
    const match = v.product?.name?.match(/\(([^()/]+)\s*\/\s*([^()/]+)\)$/)
      ?? v.name?.match(/\/\s*([^/]+)\/\s*([^/]+)$/);
    const color = (v.color || match?.[1])?.trim();
    const size = (v.size || match?.[2])?.trim();
    if (!color || !size) continue;
    if (!/^(black|schwarz)$/i.test(color)) continue;
    const label = "Schwarz";
    if (!groups.has(label)) groups.set(label, new Set());
    groups.get(label)!.add(size);
  }
  return Array.from(groups, ([color, sizes]) => ({ color, sizes: [...sizes] }));
}

// Server-only during static generation. Never send the token or raw print files to the browser.
function detail(id: string, token: string): Promise<Detail> {
  return new Promise((resolve, reject) => {
    const req = get("https://api.printful.com/store/products/" + id, {
      headers: { Authorization: "Bearer " + token },
      signal: AbortSignal.timeout(8000),
    }, res => {
      if (res.statusCode !== 200) {
        console.warn("Printful HTTP", res.statusCode);
        res.resume();
        return reject(new Error("Printful request failed"));
      }
      let payload = "";
      res.setEncoding("utf8");
      res.on("error", reject);
      res.on("data", chunk => {
        payload += chunk;
        if (payload.length > 4000000) res.destroy(new Error("Unexpected size"));
      });
      res.on("end", () => {
        try { resolve(JSON.parse(payload).result); } catch { reject(new Error("Invalid response")); }
      });
    });
    req.on("error", reject);
  });
}

export async function printfulOptions(kind: Product["kind"]) {
  const token = process.env.PRINTFUL_TOKEN?.trim();
  const id = process.env[keys[kind]]?.trim();
  if (!token || token === "disabled") return [];
  if (token && id && /^[1-9]\d*$/.test(id) &&
      Object.values(keys).filter(key => process.env[key]?.trim() === id).length === 1) {
    try {
      const groups = optionsFor(await detail(id, token), id)
        .map(({color, sizes}) => ({color, sizes: sizesFor(kind).filter(size => sizes.includes(size))}))
        .filter(group => group.sizes.length > 0);
      if (groups.length) {
        console.log("Printful", kind, "Schwarz", groups[0].sizes.join(", "));
        return groups;
      }
    } catch { /* Leave the preview available during API outages. */ }
  }
  console.warn("Printful: keine bestätigten Varianten für " + kind + ". Token und " + keys[kind] + " prüfen.");
  return [];
}
