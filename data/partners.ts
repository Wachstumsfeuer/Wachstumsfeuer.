import covers from "./covers.json";
// Only the public German PartnerNet tracking ID belongs here or in the build environment.
export const partnerTag = (process.env.AMAZON_DE_PARTNER_TAG || "").trim();
export const partnerActive = /^[a-z0-9][a-z0-9-]{0,62}-21$/i.test(partnerTag);
export function amazonBook(slug:string){
  const isbn=covers[slug as keyof typeof covers]?.isbn;
  if(!partnerActive || !isbn || !/^978\d{10}$/.test(isbn)) return;
  const digits=isbn.slice(3,12);
  const check=(11-[...digits].reduce((n,d,i)=>n+Number(d)*(10-i),0)%11)%11;
  const asin=digits+(check===10?"X":String(check));
  return {shop:"Amazon.de",url:"https://www.amazon.de/dp/"+asin+"/ref=nosim?tag="+encodeURIComponent(partnerTag)};
}
