import { calculate, type Item } from "./cart";

const euros = (cents:number) => (cents/100).toFixed(2).replace(".",",")+" €";
export function confirmation(id:string, items:Item[]) {
  const {lines,subtotal,shipping,total}=calculate(items);
  if (!lines.length || !/^[A-Z0-9]{10,32}$/.test(id)) throw Error("Testbestellung ungültig");
  const subject = "[TEST] Wachstumsfeuer · Bestellbestätigung "+id;
  const text = [
    "Wachstumsfeuer", "", "Dein Testkauf ist abgeschlossen.",
    "PayPal hat die Testzahlung bestätigt. Es wird kein Geld abgebucht und keine Ware versendet.",
    "", "Testbestellung "+id, "",
    ...lines.map(({product,size,qty,price}) =>
      qty+" × "+product.type+" „"+product.quote+"“ · Schwarz · "+size+" · "+euros(price*qty)),
    "", "Artikel "+euros(subtotal),"Versand "+euros(shipping),"Gesamt "+euros(total),
    "", "Zahlungsart PayPal Sandbox", "", "Bei Fragen erreichst du uns unter kontakt.wachstumsfeuer@outlook.de.",
    "Dein Wachstumsfeuer-Team"
  ].join("\n");
  return {subject,text};
}

export async function sendTestConfirmation(id:string,items:Item[],buyer:unknown) {
  if(process.env.WF_TEST_MAIL!=="enabled") return "off";
  const client_id=process.env.OUTLOOK_CLIENT_ID?.trim();
  const refresh_token=process.env.OUTLOOK_REFRESH_TOKEN?.trim();
  if(!buyer || buyer!==process.env.PAYPAL_ALLOWED_TEST_BUYER || !client_id || !refresh_token) return "pending";
  const options={method:"POST",cache:"no-store",redirect:"error"} as const;
  try {
    const auth=await fetch("https://login.microsoftonline.com/consumers/oauth2/v2.0/token",{
      ...options,signal:AbortSignal.timeout(6000),
      body:new URLSearchParams({client_id,refresh_token,grant_type:"refresh_token",scope:"https://graph.microsoft.com/Mail.Send offline_access"})
    });
    if(!auth.ok) return "pending";
    const token=(await auth.json()).access_token;
    if(!token) return "pending";
    const {subject,text}=confirmation(id,items);
    const response=await fetch("https://graph.microsoft.com/v1.0/me/sendMail",{
      ...options,signal:AbortSignal.timeout(7000),
      headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
      body:JSON.stringify({message:{subject,body:{contentType:"Text",content:text},
        toRecipients:[{emailAddress:{address:"kontakt.wachstumsfeuer@outlook.de"}}]},saveToSentItems:true})
    });
    if(response.status===202) return "accepted";
  } catch { /* Bei unklarem Status keine automatische Wiederholung. */ }
  return "pending";
}
