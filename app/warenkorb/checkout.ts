"use server";

import { calculate, type Item } from "@/data/cart";

function testKey() {
  const key = process.env.STRIPE_TEST_SECRET_KEY?.trim();
  return key && /^(sk|rk)_test_[A-Za-z0-9]+$/.test(key) ? key : null;
}

export async function testEnabled() { return Boolean(testKey()); }

export async function checkout(items: Item[]) {
  const key = testKey();
  if (!key) return null;
  try {
    const { lines, shipping } = calculate(items);
    if (!lines.length) return null;
    const back = "https://wachstumsfeuer.de/warenkorb";
    const body = new URLSearchParams({
      mode: "payment",
      "payment_method_types[0]": "card",
      "shipping_address_collection[allowed_countries][0]": "DE",
      success_url: back + "?test=zurueck",
      cancel_url: back,
    });
    function add(index: number, name: string, price: number, quantity: number) {
      const field = "line_items[" + index + "]";
      body.set(field + "[price_data][currency]", "eur");
      body.set(field + "[price_data][unit_amount]", String(price));
      body.set(field + "[price_data][product_data][name]", name);
      body.set(field + "[quantity]", String(quantity));
    }
    lines.forEach(({product, size, qty, price}, index) =>
      add(index, product.type + " · Schwarz · " + size, price, qty));
    if (shipping) add(lines.length, "Versand Deutschland", shipping, 1);
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST", cache: "no-store", body,
      headers: { Authorization: "Bearer " + key },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const session = await res.json();
    if (session.livemode !== false || new URL(session.url).origin !== "https://checkout.stripe.com") return null;
    return session.url as string;
  } catch { return null; }
}
