// Run only on the mailbox owner's local computer. Requires Node 20+.
import {writeFile} from "node:fs/promises";
import {homedir} from "node:os";
import {join} from "node:path";
import {setTimeout as wait} from "node:timers/promises";
const client_id=process.argv[2];
const base="https://login.microsoftonline.com/consumers/oauth2/v2.0/";
async function request(path,data){
 const r=await fetch(base+path,{method:"POST",body:new URLSearchParams({client_id,...data}),redirect:"error",signal:AbortSignal.timeout(15000)});
 return r.json();
}
async function run(){
 if(!/^[a-f0-9-]{36}$/i.test(client_id||"")) throw Error();
 const grant=await request("devicecode",{scope:"https://graph.microsoft.com/Mail.Send offline_access"});
 if(!grant.device_code || !grant.user_code) throw Error();
 console.log("Nur selbst mit kontakt.wachstumsfeuer@outlook.de anmelden. Code niemals weitergeben.");
 console.log(grant.verification_uri,grant.user_code);
 const end=Date.now()+grant.expires_in*1000;
 let delay=(grant.interval||5)*1000;
 while(Date.now()<end){
   await wait(delay);
   const r=await request("token",{grant_type:"urn:ietf:params:oauth:grant-type:device_code",device_code:grant.device_code});
   if(r.error==="authorization_pending")continue;
   if(r.error==="slow_down"){delay+=5000;continue}
   if(!r.refresh_token)throw Error();
   const file=join(homedir(),".wf-outlook-"+Date.now()+".env");
   await writeFile(file,"OUTLOOK_CLIENT_ID="+client_id+"\nOUTLOOK_REFRESH_TOKEN="+r.refresh_token+"\n",{flag:"wx",mode:0o600});
   console.log("Vertrauliche Datei",file,"– nur in Netlify hinterlegen, danach lokal löschen.");
   return;
 }
 throw Error();
}
run().catch(()=>{console.error("Einrichtung fehlgeschlagen. App-ID, Freigabe und Ablaufzeit prüfen.");process.exitCode=1});
