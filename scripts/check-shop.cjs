// Local, read-only check. Never prints IDs, env values, addresses or API responses.
const ts=require("typescript"),fs=require("node:fs"),path=require("node:path")
const cache={}
function load(file){
  if(cache[file])return cache[file]
  const exports=cache[file]={}
  const code=ts.transpileModule(fs.readFileSync(file+".ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText
  new Function("exports","require",code)(exports,id=>load(path.join(path.dirname(file),id)))
  return exports
}
async function run(){
 const {ready,printfulOptions}=load("data/printful")
 const {products}=load("data/products")
 const {sizesFor}=load("data/shop")
 for(const {kind,type} of products){
    const sizes=ready(kind)?await printfulOptions(kind):[]
    const missing=sizesFor(kind).filter(s=>!sizes.includes(s))
    console.log(type,ready(kind)?sizes.length?"Verfügbar "+sizes.join(", "):"Keine eindeutig bestätigte Variante":"Zugang oder Produktzuordnung fehlt")
    if(missing.length){console.log("Nicht bestätigt:",missing.join(", "));process.exitCode=1}
 }
 for(const [label,keys] of Object.entries({"PayPal Sandbox":["PAYPAL_SANDBOX_CLIENT_ID","PAYPAL_SANDBOX_CLIENT_SECRET"],"Impressum":["OPERATOR_STREET","OPERATOR_POSTCODE_CITY","OPERATOR_PHONE"]})){
   const ok=keys.every(k=>process.env[k]?.trim())
   console.log(label,ok?"Angaben vorhanden, Inhalt ungeprüft":"unvollständig")
   if(!ok)process.exitCode=1
 }
 console.log("Entwurfstest",process.env.PRINTFUL_SANDBOX_DRAFTS==="enabled"&&process.env.PAYPAL_ALLOWED_TEST_BUYER?"für Testkäufer konfiguriert":"aus")
}
run().catch(()=>{console.error("Prüfung fehlgeschlagen");process.exitCode=1})
