import { sizesFor } from "./shop";
import type { Product } from "./products";
import { calculate, type Item } from "./cart";

const keys = {shirt:"PRINTFUL_SHIRT_ID", tank:"PRINTFUL_TANK_ID", hoodie:"PRINTFUL_HOODIE_ID"};
type Kind = Product["kind"];
type Variant = {id:number; sync_product_id:number; name?:string; synced:boolean; is_ignored?:boolean; availability_status:string; size?:string; color?:string; product?:{name?:string}};
type Detail = {sync_product?:{id:number;is_ignored?:boolean}; sync_variants?:Variant[]};
const invalid = () => {throw Error("Printful-Zuordnung nicht verfügbar")};
function productId(kind:Kind) {
  const id=process.env[keys[kind]]?.trim();
  if(!id || !/^[1-9]\d*$/.test(id) || Object.values(keys).filter(key=>process.env[key]?.trim()===id).length!==1)return invalid();
  return id;
}
export function ready(kind:Kind) {
  try { productId(kind); const token=process.env.PRINTFUL_TOKEN?.trim();return !!token && token!=="disabled" }
  catch{return false}
}
async function request<T>(path:string,body?:object):Promise<T>{
  const token=process.env.PRINTFUL_TOKEN?.trim(),store=process.env.PRINTFUL_STORE_ID?.trim();
  if(!token || token==="disabled" || (store&&!/^[1-9]\d*$/.test(store)))return invalid();
  const response=await fetch("https://api.printful.com"+path,{
    method:body?"POST":"GET", redirect:"error",cache:"no-store",signal:AbortSignal.timeout(7000),
    headers:{Authorization:"Bearer "+token,"Content-Type":"application/json",...(store?{"X-PF-Store-Id":store}:{})},
    body:body?JSON.stringify(body):undefined
  });
  if(!response.ok) return invalid();
  const data=await response.json();
  if(!data.result)return invalid();
  return data.result;
}
export function variantsFor(data:Detail,id:string,kind:Kind){
  if(String(data.sync_product?.id)!==id || data.sync_product?.is_ignored || !Array.isArray(data.sync_variants)) return invalid();
  const bySize=new Map<string,number>();
  for(const v of data.sync_variants){
    if(v.synced!==true || v.is_ignored || v.availability_status!=="active" || String(v.sync_product_id)!==id ||
      !Number.isSafeInteger(v.id) || v.id<=0) continue;
    const match=v.product?.name?.match(/\(([^()/]+)\s*\/\s*([^()/]+)\)$/) ?? v.name?.match(/\/\s*([^/]+)\/\s*([^/]+)$/);
    const color=(v.color||match?.[1])?.trim();
    const size=(v.size||match?.[2])?.trim().toUpperCase().replace(/^XXL$/,"2XL");
    if(!color || !/^(black|schwarz)$/i.test(color)||!size||!sizesFor(kind).includes(size))continue;
    if(bySize.has(size)||[...bySize.values()].includes(v.id))return invalid();
    bySize.set(size,v.id);
  }
  return bySize;
}
async function load(kind:Kind){
  const id=productId(kind);
  return variantsFor(await request<Detail>("/store/products/"+id),id,kind);
}
export async function printfulOptions(kind:Kind){
  try{const map=await load(kind);return sizesFor(kind).filter(size=>map.has(size))}
  catch{return []}
}
export async function resolveItems(cart:Item[]){
  const {lines}=calculate(cart);
  if(!lines.length)return invalid();
  const groups=new Map(await Promise.all([...new Set(lines.map(l=>l.product.kind))].map(async k=>[k,await load(k)] as const)));
  return lines.map(({product,size,qty,price})=>{
    const sync_variant_id=groups.get(product.kind)?.get(size);
    if(!sync_variant_id)return invalid();
    return {sync_variant_id,quantity:qty,retail_price:(price/100).toFixed(2)};
  });
}
type Shipping={name?:{full_name?:string};address?:{country_code?:string;address_line_1?:string;address_line_2?:string;admin_area_2?:string;postal_code?:string}};
export function recipient(shipping:Shipping){
  const a=shipping?.address;
  const name=shipping?.name?.full_name?.trim(),address1=a?.address_line_1?.trim(),city=a?.admin_area_2?.trim(),zip=a?.postal_code?.trim();
  if(a?.country_code!=="DE"||!name||!address1||!city||!zip||!/^\d{5}$/.test(zip))return invalid();
  return {name,address1,address2:a.address_line_2?.trim()||"",city,zip,country_code:"DE"};
}
// Only the configured PayPal test buyer can create a non-billable draft.
export async function sandboxDraft(id:string,buyer:string|undefined,shipping:Shipping,items:Awaited<ReturnType<typeof resolveItems>>){
  if(process.env.PRINTFUL_SANDBOX_DRAFTS!=="enabled")return "simulation" as const;
  if(!buyer || buyer!==process.env.PAYPAL_ALLOWED_TEST_BUYER || !/^[A-Z0-9]{10,25}$/.test(id))return invalid();
  const external_id="wf-t-"+id;
  const body={external_id,recipient:recipient(shipping),items,retail_costs:{currency:"EUR"}};
  type Draft={status:string;external_id:string;items:{sync_variant_id:number;quantity:number}[]};
  let draft:Draft;
  try {draft=await request<Draft>("/orders",body)}
  catch {draft=await request<Draft>("/orders/@"+external_id)}
  if(draft.external_id!==external_id||draft.status!=="draft"||draft.items?.length!==items.length ||
    !items.every(i=>draft.items.some(j=>j.sync_variant_id===i.sync_variant_id&&j.quantity===i.quantity)))return invalid();
  return "draft" as const;
}
