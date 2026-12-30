// Run from project root with node scripts/shop-test.cjs. No external traffic or secrets.
const assert=require("node:assert/strict"),ts=require("typescript"),fs=require("node:fs"),path=require("node:path")
const env={PAYPAL_SANDBOX_CLIENT_ID:"a".repeat(34),PAYPAL_SANDBOX_CLIENT_SECRET:"b".repeat(34),PRINTFUL_TOKEN:"fixture",PRINTFUL_HOODIE_ID:"123",PRINTFUL_SHIRT_ID:"124",PRINTFUL_TANK_ID:"125"}
const modules={},jar=new Map()
function load(file){
  if(modules[file])return modules[file]
  const exports=modules[file]={}
  const code=ts.transpileModule(fs.readFileSync(file+".ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText
  const get=(id)=>id==="next/headers"?{cookies:async()=>({get:k=>({value:jar.get(k)}),set:(k,v)=>jar.set(k,v)})}:id==="node:crypto"?require(id):load(id.startsWith("@/")?id.slice(2):path.join(path.dirname(file),id))
  new Function("exports","require","process","fetch",code)(exports,get,{env},mock)
  return exports
}
const id="SANDBOX12345678",variant={id:345,sync_product_id:123,synced:true,availability_status:"active",color:"Black",size:"M"}
let available=[variant],order,posts=0,captures=0,draft,fail=false
const response=data=>({ok:true,json:async()=>data})
let mails=[]
async function mock(url,opts){
  const u=new URL(url),p=u.pathname
  if(u.hostname==="login.microsoftonline.com")return response({access_token:"test"})
  if(u.hostname==="graph.microsoft.com" && p==="/v1.0/me/sendMail"){
    mails.push(opts)
    if(mails.length===1)throw Error("timeout")
    return {status:202}
  }
  if(u.hostname==="api.printful.com"){
    if(["/store/products/124","/store/products/125"].includes(p)){
      const n=Number(p.split("/").pop())
      return response({result:{sync_product:{id:n},sync_variants:[{...variant,sync_product_id:n,id:n+1000}]}})
    }
    if(p==="/store/products/123")return response({result:{sync_product:{id:123},sync_variants:available}})
    if(p==="/orders"&&!u.search){
      posts++;draft={...JSON.parse(opts.body),status:"draft"}
      assert.equal(draft.confirm,undefined)
      if(fail)throw Error("timeout")
      return response({result:draft})
    }
    if(p==="/orders/@wf-t-"+id)return response({result:draft})
  }
  if(u.hostname==="api-m.sandbox.paypal.com"){
    if(p==="/v1/oauth2/token")return response({access_token:"test"})
    if(p==="/v2/checkout/orders"){
      order=JSON.parse(opts.body);order.id=id;order.status="APPROVED";order.payer={payer_id:"testbuyer"}
      order.purchase_units[0].shipping={name:{full_name:"Test Person"},address:{country_code:"DE",address_line_1:"Testweg 1",postal_code:"77652",admin_area_2:"Offenburg"}}
      return response({id,links:[{rel:"payer-action",href:"https://www.sandbox.paypal.com/checkoutnow?token="+id}]})
    }
    if(p==="/v2/checkout/orders/"+id)return response(structuredClone(order))
    if(p==="/v2/checkout/orders/"+id+"/capture"){
      captures++;order.status="COMPLETED";order.purchase_units[0].payments={captures:[{status:"COMPLETED",amount:order.purchase_units[0].amount}]};return response(structuredClone(order))
    }
  }
  throw Error("Unexpected request")
}
async function run(){
 const {checkout,finishTest}=load("app/warenkorb/checkout")
 const item={slug:"nobody-cares-hoodie",size:"M",qty:1}
 const mixed=[item,{...item,slug:"dont-cheat-yourself-shirt"},{...item,slug:"winning-tanktop"}]
 assert.ok(await checkout(mixed))
 assert.equal(order.purchase_units[0].amount.value,"114.70")
 assert.equal(order.purchase_units[0].amount.breakdown.shipping.value,"0.00")
 assert.deepEqual((await load("data/printful").resolveItems(mixed)).map(v=>v.sync_variant_id),[345,1124,1125])
 for(const bad of [{qty:0},{qty:11},{size:"S"},{slug:"unknown"}])assert.equal(await checkout([{...item,...bad}]),null)
 for(const bad of [{synced:false},{is_ignored:true},{availability_status:"out_of_stock"},{color:"White"},{sync_product_id:99}]){
    available=[{...variant,...bad}];assert.equal(await checkout([item]),null)
 }
 available=[variant,variant];assert.equal(await checkout([item]),null)
 available=[variant];assert.ok(await checkout([item]));const unit=order.purchase_units[0]
 assert.equal(unit.amount.value,"59.80")
 assert.equal(await finishTest("UNRELATED123"),false)
 unit.amount.value="0.01";assert.equal(await finishTest(id),false);unit.amount.value="59.80"
 unit.shipping.address.country_code="FR";assert.equal(await finishTest(id),false);unit.shipping.address.country_code="DE"
 available=[{...variant,id:777}];assert.equal(await finishTest(id),false);available=[variant]
 assert.equal(captures,0);assert.deepEqual(await finishTest(id),{draft:"simulation",mail:"off"});assert.equal(posts,0)
 env.PRINTFUL_SANDBOX_DRAFTS="enabled"
 assert.ok(await checkout([{...item,qty:2}]));assert.equal(order.purchase_units[0].amount.value,"109.80")
 assert.equal(await finishTest(id),false);assert.equal(posts,0)
 env.PAYPAL_ALLOWED_TEST_BUYER="testbuyer";fail=true
 assert.deepEqual(await finishTest(id),{draft:"draft",mail:"off"});assert.equal(posts,1)
 assert.deepEqual(draft.items,[{sync_variant_id:345,quantity:2,retail_price:"54.90"}])
 assert.equal(await finishTest(id),false);assert.equal(posts,1)
 assert.equal(mails.length,0)
 Object.assign(env,{WF_TEST_MAIL:"enabled",OUTLOOK_CLIENT_ID:"fixture",OUTLOOK_REFRESH_TOKEN:"fixture",PRINTFUL_SANDBOX_DRAFTS:"off",PAYPAL_SANDBOX_MERCHANT_ID:"seller"})
 assert.ok(await checkout(mixed))
 assert.equal(await finishTest(id),false)
 order.purchase_units[0].payee={merchant_id:"seller"}
 order.payer.payer_id="other";assert.equal(await finishTest(id),false);assert.equal(mails.length,0)
 order.payer.payer_id="testbuyer"
 assert.deepEqual(await finishTest(id),{draft:"simulation",mail:"pending"})
 assert.equal(await finishTest(id),false);assert.equal(mails.length,1)
 assert.ok(await checkout(mixed))
 order.purchase_units[0].payee={merchant_id:"seller"}
 const count=captures+1
 assert.deepEqual(await finishTest(id),{draft:"simulation",mail:"accepted"})
 assert.equal(await finishTest(id),false);assert.equal(captures,count)
 assert.equal(mails.length,2)
 assert.equal(mails[0].body,mails[1].body)
 const message=JSON.parse(mails[0].body)
 assert.deepEqual(message.message.toRecipients,[{emailAddress:{address:"kontakt.wachstumsfeuer@outlook.de"}}])
 for(const part of ["114,70 €","Versand 0,00 €","Tanktop","Hoodie","T-Shirt","[TEST]"])assert.ok(mails[0].body.includes(part))
 assert.ok(!mails[0].body.includes("Testweg"))
 console.log("OK — mail timeout and success, fixed recipient, test label, merchant, amount, privacy")
 console.log("OK — validated cart, variant changes, availability, shipping, amount, buyer, draft recovery and replay")
}
run().catch(e=>{console.error(e);process.exitCode=1})
