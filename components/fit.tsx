import type {Product} from "@/data/products";
import {sizesFor} from "@/data/shop";

// Width and length in inches at the smallest size. Each step adds 2" and 1".
const models = {
  shirt: {name:"Gildan 5000", width:18, length:28, fabric:"100 % Baumwolle", text:"Klassischer Rundhalsausschnitt, gerader Schnitt und ein kleiner, zweizeiliger Druck auf der linken Brust."},
  hoodie: {name:"Gildan 18500", width:20, length:27, fabric:"50 % Baumwolle, 50 % Polyester", text:"Weiche Innenseite und Kängurutasche. Vorne sitzt der kleine Wachstumsfeuer-Schriftzug, hinten der große zweizeilige Print."},
  tank: {name:"Bella + Canvas 3480", width:16.25, length:26, fabric:"100 % Baumwolle", text:"Ärmelloser Schnitt mit breiten Trägern. Der kleine Schriftzug sitzt links auf der Brust, der dreizeilige Print zwischen den Schulterblättern."}
};
function cm(inches:number){return (inches*2.54).toFixed(1).replace(".",",")}
export function Fit({kind}:{kind:Product["kind"]}) {
  const m=models[kind];
  return <div className="mt-5 divide-y divide-black/15 border-y border-black/15 text-sm leading-6">
    <details className="py-4">
      <summary className="cursor-pointer font-bold">Größentabelle in cm</summary>
      <p className="my-3">Lege ein ähnliches Kleidungsstück flach hin. Miss die Breite von Achsel zu Achsel und die Länge von der Schulter bis zum Saum.</p>
      <table className="w-full text-center tabular-nums"><thead className="bg-[#e6efcc]"><tr><th className="py-2">Größe</th><th>Breite</th><th>Länge</th></tr></thead>
      <tbody>{sizesFor(kind).map((size,i)=><tr key={size} className="border-b border-black/10"><th scope="row" className="py-1">{size}</th><td>{cm(m.width+i*2)}</td><td>{cm(m.length+i)}</td></tr>)}</tbody></table>
      <p className="pt-3 text-black/65">Richtwerte für {m.name}. Die Maße können je nach Fertigung leicht abweichen.</p>
    </details>
    <details className="py-4"><summary className="cursor-pointer font-bold">Material und Pflege</summary>
      <p className="pt-3">{m.name} · Schwarz · {m.fabric}</p>
      <p className="pt-2">Auf links und kalt mit ähnlichen Farben waschen. An der Luft trocknen und den Druck beim Bügeln aussparen. Beachte das Pflegeetikett.</p></details>
    <details className="py-4"><summary className="cursor-pointer font-bold">Druck und Versand</summary><p className="pt-3">Printful bedruckt jedes Teil nach Bestellung. Die Bilder sind digitale Vorschauen. Position und Größe des Drucks können leicht abweichen.</p>
    <p className="pt-2">Lieferung innerhalb Deutschlands für 4,90 € pro Bestellung, ab 69 € Warenwert kostenlos. Der Verkauf ist noch geschlossen.</p></details>
  </div>
}
export function Description({kind}:{kind:Product["kind"]}) {return <p className="pt-5 leading-7 text-black/70">{models[kind].text}</p>}
