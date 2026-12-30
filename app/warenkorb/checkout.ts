"use server";

import { sendTestConfirmation } from "@/data/confirmation";
import { resolveItems, recipient, sandboxDraft, ready } from "@/data/printful";
import { randomUUID, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { calculate, type Item } from "@/data/cart";

const api = "https://api-m.sandbox.paypal.com";
const origin=process.env.WF_TEST_ORIGIN?.trim() || "https://wachstumsfeuer.de";
const cart = origin + "/warenkorb";
const session = "__Host-wf-paypal-test";
const cookieOptions = { secure: true, httpOnly: true, sameSite: "lax", path: "/" } as const;
const orderId = /^[A-Z0-9]{10,32}$/;
const amount = (cents: number) => ({ currency_code: "EUR", value: (cents / 100).toFixed(2) });

function credentials() {
  const id = process.env.PAYPAL_SANDBOX_CLIENT_ID?.trim();
  const secret = process.env.PAYPAL_SANDBOX_CLIENT_SECRET?.trim();
  const valid = /^[a-zA-Z0-9_-]{30,200}$/;
  return id && secret && valid.test(id) && valid.test(secret) ? { id, secret } : null;
}

export async function testEnabled() { return /^https:\/\/(?:wachstumsfeuer\.de|(?:[a-z0-9-]+--)?wachstumsfeuer\.netlify\.app)$/.test(origin) && Boolean(credentials()) && (["hoodie","shirt","tank"] as const).every(ready); }

async function request(path: string, init: RequestInit) {
  const res = await fetch(api + path, { ...init, redirect: "error", cache: "no-store",
    signal: AbortSignal.timeout(8500) });
  if (!res.ok) throw Error("PayPal-Testdienst nicht verfügbar");
  return res.json();
}

async function authorize() {
  const keys = credentials();
  if (!keys) throw Error("Testkasse deaktiviert");
  const auth = Buffer.from(keys.id + ":" + keys.secret).toString("base64");
  const { access_token } = await request("/v1/oauth2/token", {
    method: "POST",
    headers: { Authorization: "Basic " + auth, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  if (!access_token) throw Error("Testzugang fehlgeschlagen");
  return { Authorization: "Bearer " + access_token, "Content-Type": "application/json", Prefer: "return=representation" };
}

export async function checkout(items: Item[]) {
  try {
    const { lines, subtotal, shipping, total } = calculate(items);
    if (!lines.length || !(await testEnabled())) return null;
    const variants = await resolveItems(items);
    const nonce = randomUUID();
    const binding = createHash("sha256").update(JSON.stringify([nonce,variants])).digest("hex");
    const order = await request("/v2/checkout/orders", {
      method: "POST",
      headers: { ...await authorize(), "PayPal-Request-Id": nonce },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{
          custom_id: binding,
          description: "Wachstumsfeuer – Testkauf ohne Versand",
          amount: { ...amount(total), breakdown: { item_total: amount(subtotal), shipping: amount(shipping) } },
          items: lines.map(({product, size, price, qty}) => ({
            name: product.type + " · Schwarz · " + size, quantity: String(qty), unit_amount: amount(price),
          })),
        }],
        payment_source: { paypal: { experience_context: {
          brand_name: "Wachstumsfeuer – Test", locale: "de-DE", user_action: "PAY_NOW",
          shipping_preference: "GET_FROM_FILE",
          return_url: cart + "?test=paypal", cancel_url: cart + "?test=abbruch",
        } } },
      }),
    });
    const link = order.links?.find((l: {rel: string}) => l.rel === "payer-action" || l.rel === "approve");
    if (!link || !orderId.test(order.id)) return null;
    const url = new URL(link.href);
    if (url.origin !== "https://www.sandbox.paypal.com" || url.username || url.password ||
        url.searchParams.get("token") !== order.id) return null;
    (await cookies()).set(session, [order.id, nonce, Buffer.from(JSON.stringify(lines.map(l=>[l.product.slug,l.size,l.qty]))).toString("base64url")].join(":"), { ...cookieOptions, maxAge: 1800 });
    return url.href;
  } catch { return null; }
}

export async function finishTest(id: string): Promise<false|{draft:"draft"|"simulation"|"pending";mail:"off"|"accepted"|"pending"}> {
  try {
    const jar = await cookies();
    const [expected, nonce, encoded] = (jar.get(session)?.value ?? "").split(":");
    if (!orderId.test(id) || id !== expected || !nonce || !encoded || encoded.length>2500) return false;
    const cartItems:Item[]=JSON.parse(Buffer.from(encoded,"base64url").toString()).map(([slug,size,qty]:[string,string,number])=>({slug,size,qty}));
    const {total}=calculate(cartItems);
    const variants=await resolveItems(cartItems);
    const binding=createHash("sha256").update(JSON.stringify([nonce,variants])).digest("hex");
    const headers = await authorize();
    const path = "/v2/checkout/orders/" + id;
    const order = await request(path, { headers });
    const unit = order.purchase_units?.[0];
    const seller=process.env.PAYPAL_SANDBOX_MERCHANT_ID?.trim();
    if(seller && unit?.payee?.merchant_id!==seller) return false;
    if (order.id !== id || order.purchase_units?.length !== 1 || unit?.custom_id !== binding ||
        unit.amount?.currency_code !== "EUR" || unit.amount?.value !== amount(total).value) return false;
    if (order.status !== "APPROVED" && order.status !== "COMPLETED") return false;
    recipient(unit.shipping);
    const buyer=order.payer?.payer_id || order.payment_source?.paypal?.account_id;
    if((process.env.PRINTFUL_SANDBOX_DRAFTS==="enabled" || process.env.WF_TEST_MAIL==="enabled") && (!buyer || buyer!==process.env.PAYPAL_ALLOWED_TEST_BUYER))return false;
    const result = order.status === "COMPLETED" ? order : await request(path + "/capture", {
      method: "POST", headers: { ...headers, "PayPal-Request-Id": "capture-" + id }, body: "{}",
    });
    const capture = result.purchase_units?.[0]?.payments?.captures?.[0];
    if (result.id !== id || result.status !== "COMPLETED" || capture?.status !== "COMPLETED" ||
        capture.amount?.currency_code !== "EUR" || capture.amount?.value !== unit.amount.value) return false;
    const [draft,mail]=await Promise.all([
      sandboxDraft(id,buyer,unit.shipping,variants).catch(()=>"pending" as const),
      order.status==="COMPLETED" && process.env.WF_TEST_MAIL==="enabled" ? "pending" as const : sendTestConfirmation(id,cartItems,buyer)
    ]);
    if(draft==="pending") return {draft,mail};
    jar.set(session, "", { ...cookieOptions, maxAge: 0 });
    return {draft,mail};
  } catch { return false; }
}
