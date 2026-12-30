"use client";
import {useRef,useState, type ReactNode} from "react";
const gifts = [
  ["Der Funke","Vielleicht bist du längst der Mensch, den du früher gebraucht hättest.","Wem könntest du heute genau das sagen, was du damals gern gehört hättest?"],
  ["Zwischen den Zeilen","Manchmal liest du denselben Satz ein zweites Mal und er sagt dir etwas völlig Neues.","Schlag ein altes Lieblingsbuch auf. Welche Stelle würdest du heute unterstreichen?"],
  ["Der Samen","Jemand sitzt heute im Schatten eines Baumes, den ein anderer vor Jahren gepflanzt hat.","Was kannst du heute anfangen, wofür dir später jemand dankbar sein könnte?"]
];
export function Secret({index,children}:{index:number;children?:ReactNode}){
 const ref=useRef<HTMLDialogElement>(null);
 const [found,setFound]=useState(1);
 const [title,thought,question]=gifts[index];
 return <>
  <button type="button" className={"hidden-gift gift-"+index} aria-label={["Flamme erkunden","Lesezeichen öffnen","Samen entdecken"][index]} aria-haspopup="dialog" onClick={()=>{
    try{
      const k="wf-gedanken",bits=(Number(sessionStorage.getItem(k))|1<<index)&7;
      sessionStorage.setItem(k,String(bits));
      setFound(bits.toString(2).split("1").length-1);
    }catch{setFound(0)}
    ref.current?.showModal()
  }}>
   {children||<svg aria-hidden="true" viewBox="0 0 42 46" width="38" height="42" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {index===1?<><path fill="#723d20" d="M12 5h18v34l-9-7-9 7Z"/><path d="m21 12 1.8 5.2L28 19l-5.2 1.8L21 26l-1.8-5.2L14 19l5.2-1.8Z" fill="currentColor"/></>:<><path d="M21 39Q27 21 13 13M21 28Q24 19 31 16"/><path d="M19 21Q5 21 4 7Q19 5 19 21ZM23 25Q22 10 38 10Q38 25 23 25Z" fill="#6f4124"/><path d="M13 40Q21 35 29 40"/></>}
   </svg>}
  </button>
  <dialog ref={ref} className="thought-box" aria-label={title} onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
   <div><button className="thought-close" aria-label="Botschaft schließen" onClick={()=>ref.current?.close()}>×</button>
    <small>{title}</small>
    <p>{thought}</p>
    <div>{question}</div>
    <button className="thought-end" onClick={()=>ref.current?.close()}>Weiter entdecken →</button>
    {found>0&&<small aria-live="polite">{found===3?"Alle drei Botschaften entdeckt":found+" von 3 Botschaften entdeckt"}</small>}
   </div>
  </dialog>
 </>
}
