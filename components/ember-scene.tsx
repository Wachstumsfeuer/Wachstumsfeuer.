"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; life: number; age: number; speed: number; drift: number; size: number };
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function EmberScene() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = section.current?.closest("main"), frame = stage.current, surface = canvas.current;
    if (!root || !frame || !surface) return;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    let models:ReturnType<typeof import("./story-models").createModels>=null;
    let disposed=false;
    void import("./story-models").then(({createModels})=>{
      if(disposed)return;
      models=createModels();
      if(models){surface.dataset.depth="3d";draw(0)}
    }).catch(()=>{models?.dispose();models=null;cachedPhase=-1});
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoodie = new Image();
    hoodie.src = "/mockups/hoodie-back.webp";
    const sparks: Spark[] = [];
    let width = 0, height = 0, raf = 0, previous = 0, active = true;
    let phase = 0, progress = 0, time = 0;

    // Pre-render a tiny light texture: each spark is a cheap drawImage call.
    const texture = document.createElement("canvas");
    texture.width = texture.height = 64;
    const tx = texture.getContext("2d");
    if (tx) {
      const g = tx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "#fff5d5");
      g.addColorStop(.14, "#ffcf74");
      g.addColorStop(.35, "#e65d20aa");
      g.addColorStop(1, "#e65d2000");
      tx.fillStyle = g;
      tx.fillRect(0, 0, 64, 64);
    }

    const paperLayer = document.createElement("canvas");
    let cachedPhase = -1;
    const sound=root.querySelector<HTMLButtonElement>(".wf-sound");
    let audio:AudioContext|undefined;
    let filter:BiquadFilterNode|undefined;
    function toggleSound(){
      if(!sound)return;
      if(audio){void audio.close();audio=undefined;filter=undefined;}
      else {
        const ac=new AudioContext();
        audio=ac;
        const buffer=ac.createBuffer(1,ac.sampleRate*8,ac.sampleRate);
        const samples=buffer.getChannelData(0);
        let wind=0,fire=0;
        for(let i=0;i<samples.length;i++){
          wind=.986*wind+.014*(Math.random()*2-1);
          fire=Math.random()<.00028?Math.random()*.32:fire*.989;
          samples[i]=wind*.45+fire*(Math.random()*2-1);
        }
        const src=ac.createBufferSource();
        filter=ac.createBiquadFilter();
        filter.frequency.value=1800;
        src.buffer=buffer;src.loop=true;src.connect(filter).connect(ac.destination);
        src.start();void ac.resume();
      }
      sound.textContent=audio?"Ton aus":"Ton an";
      sound.setAttribute("aria-pressed",String(!!audio));
    }
    sound?.addEventListener("click",toggleSound);
    let cursorX=0,cursorY=0;
    function point(e:PointerEvent){
      if(e.pointerType==="mouse"){
        cursorX=e.clientX/window.innerWidth-.5;
        cursorY=e.clientY/window.innerHeight-.5;
      }
    }
    window.addEventListener("pointermove",point);
    let chapter=0;
    function measure() {
      if (!frame || !root || !surface || !ctx) return;
      const rect = frame.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      paperLayer.width = surface.width;
      paperLayer.height = surface.height;
      paperLayer.getContext("2d")?.setTransform(ratio,0,0,ratio,0,0);
      cachedPhase = -1;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      updateProgress();
      draw(0);
    }
    function updateProgress() {
      if (!root || !frame) return;
      const range = Math.max(1, root.offsetHeight - frame.offsetHeight);
      const top = Number.parseFloat(window.getComputedStyle(frame).top) || 0;
      progress = clamp((top - root.getBoundingClientRect().top) / range);
      const panels = root.querySelectorAll<HTMLElement>(".wf-chapter, .wf-section, .wf-collection, .wf-closing");
      phase = 0;
      const anchor = top + frame.offsetHeight / 2;
      for(let i=1;i<panels.length;i++){
        const a=panels[i-1].getBoundingClientRect(), b=panels[i].getBoundingClientRect();
        phase += clamp((anchor-a.top-a.height/2)/(b.top+b.height/2-a.top-a.height/2));
      }
      if(motion.matches) phase=0;
      panels.forEach((panel,index) => {
        const amount = Math.abs(index - phase);
        const fade = motion.matches || width < 900 ? 1 : 1 - .98 * clamp((amount - .27) / .22);
        panel.style.setProperty("--read",String(fade));
      });
      chapter=phase;
      const keys=[0,0,1,1.58,2,3,3.55,4,5,6];
      const j=Math.min(8,Math.floor(chapter));
      phase=keys[j]+(keys[j+1]-keys[j])*(chapter-j);
      if(motion.matches)chapter=1;
      if(filter && audio)filter.frequency.setTargetAtTime(1900-1400*clamp(1-Math.abs(4-chapter)/3),audio.currentTime,.3);
      root.style.setProperty("--story-bg",["#10130f","#131512","#221811","#301d12","#172619","#263e2f","#e2ce9f","#eddfbe","#10130f","#10130f"][Math.round(chapter)]);
      root.style.setProperty("--wf-progress", String(progress));
    }

    function draw(delta: number) {
      if (!ctx || !width || !height) return;
      const mobile = width < 900;
      const mix = (values: number[]) => {
        const i = Math.min(values.length - 2, Math.floor(phase));
        const u = phase-i;
        return values[i]+(values[i+1]-values[i])*u*u*(3-2*u);
      };
      const position=(v:number[])=>{
        const i=Math.min(8,Math.floor(chapter)),k=chapter-i;
        return v[i]+(v[i+1]-v[i])*k*k*(3-2*k);
      };
      const x = width * (mobile ? .5 : position([.737,.268,.73,.265,.74,.27,.73,.74,.27,.5]));
      const y = height * (mobile ? mix([.235,.25,.23,.234,.235,.235,.235]) : position([.49,.59,.65,.49,.55,.63,.54,.56,.58,.29]));
      const size = Math.min(width * (mobile ? .72 : .416), height * (mobile ? .37 : .78)) *
        position([1,1,.92,1.13,1.04,.91,1,.86,.77,.57]);
      const scale = size * .555;
      const energy = mix([.71,.97,.64,.78,.54,.92,.72]);
      const pitch = mix([.29,.62,.22,.69,.43,.27,.36]);
      const angle = mix([-.08,.09,-.07,.06,-.12,.12,0]);
      
      const turn = clamp(((phase%1)-.13)/.74)*Math.PI;
      const flameHeight = scale * (.07 + energy * .83);
      const flameWidth = scale * (.02 + energy * .19);
      ctx.clearRect(0, 0, width, height);

      const ramp=(a:number,b:number)=>{
        const k=clamp((chapter-a)/(b-a));return k*k*(3-2*k);
      };
      const opening=ramp(.12,.95);
      const forest=ramp(3,5)-ramp(5.8,7);
      const paper=ramp(5.4,6.85)-ramp(7.14,7.85);
      const earth=ramp(1.6,3)-ramp(3,4.35);
      const light=forest*.73+paper;
      const sky=ctx.createLinearGradient(0,0,0,height);
      sky.addColorStop(0,`rgb(${9+forest*53+paper*210+earth*55},${12+forest*104+paper*190+earth*22},${13+forest*86+paper*150+earth*11})`);
      sky.addColorStop(.63,`rgb(${26+forest*95+paper*212+earth*42},${21+forest*124+paper*202+earth*17},${16+forest*84+paper*176+earth*10})`);
      sky.addColorStop(1,`rgb(${9+light*220},${12+light*205},${12+light*166})`);
      ctx.fillStyle=sky;ctx.fillRect(0,0,width,height);
      ctx.save();
      const halo=ctx.createRadialGradient(x,y,0,x,y,size*1.14);
      halo.addColorStop(0,"#ff9e4640");halo.addColorStop(.52,"#ca652314");halo.addColorStop(1,"#00000000");
      ctx.fillStyle=halo;ctx.fillRect(0,0,width,height);
      if(chapter>2.12 && chapter<5.68){
        ctx.globalAlpha=(ramp(2.12,3)-ramp(4.9,5.68))*.78;
        const land=y+size*(.07+.10*ramp(3,4));
        for(let i=0;i<5;i++){
          ctx.beginPath();ctx.moveTo(0,height);
          for(let j=0;j<=width+12;j+=12){
            const u=(j-x)/size;
            ctx.lineTo(j,land+size*(.047*i+.013*Math.sin(10*u+i)+.009*Math.sin(23*u)+.003*Math.cos(88*u+i)-.12*u*u/(1+u*u)));
          }
          ctx.lineTo(width,height);ctx.closePath();
          ctx.fillStyle=["#916334","#664024","#4b2b1a","#382015","#251711"][i];ctx.fill();
        }
      }
      ctx.restore();
      ctx.save();
      const sun=ctx.createRadialGradient(x,y-size*.29,0,x,y-size*.29,size*.76);
      sun.addColorStop(0,"#fff9c9");sun.addColorStop(1,"#e5bf6900");
      ctx.globalAlpha=forest*.96;ctx.fillStyle=sun;ctx.fillRect(0,0,width,height);
      ctx.globalAlpha=1;
      for(let j=0;j<112;j++){
        const a=j*2.39996+time*.018;
        const dist=(.08+.78*((j*73)%113)/113)*size;
        const sx=x+Math.sin(a)*dist+cursorX*35;
        const sy=y+Math.cos(a)*dist-.13*size+Math.sin(j+time*.54)*9;
        const r=(2+j%7)*(.6+.4*Math.sin(time+j));
        ctx.globalAlpha=(.15+.45*(1-opening))*(1-paper);
        ctx.drawImage(texture,sx-r,sy-r,r*2,r*2);
      }
      if(chapter<1){
        ctx.translate(x,y);
        ctx.globalCompositeOperation="lighter";
        for(let i=0;i<125;i++){
          const k=i/125,rad=size*(.43*k+.002)*(1-opening);
          const a=k*9+time*.42+chapter*3;
          const sx=rad*Math.cos(a)+cursorX*k*42;
          const sy=rad*Math.sin(a)*.75+cursorY*k*38;
          const r=(1-k)*size*.026+1;
          ctx.globalAlpha=(1-opening)*(1-k);
          ctx.drawImage(texture,sx-r,sy-r,r*2,r*2);
        }
        ctx.globalAlpha=1-opening;
        const d=size*(.28+Math.sin(time*2)*.025);
        ctx.drawImage(texture,-d,-d,d*2,d*2);
      }
      ctx.restore();
      if(!mobile && chapter>2.42 && chapter<5.1){
        const veil=ctx.createLinearGradient(0,0,width,0);
        const right=position([0,0,0,1,0,1,0,0,0,0]);
        veil.addColorStop(0,"rgba(16,18,14,"+(.82*(1-right))+")");
        veil.addColorStop(1,"rgba(16,18,14,"+(.82*right)+")");
        ctx.globalAlpha=ramp(2.42,2.95)-ramp(4.61,5.1);
        ctx.fillStyle=veil;ctx.fillRect(0,0,width,height);ctx.globalAlpha=1;
      }
      // Warm light grows from a single ember into a flowing flame.
      ctx.globalCompositeOperation = "source-over";
      const glow = ctx.createRadialGradient(x, y, 0, x, y, scale * (.7 + energy * .35));
      glow.addColorStop(0, `rgba(155, 48, 12, ${.10 + energy * .25})`);
      glow.addColorStop(.35, `rgba(105, 35, 10, ${energy * .14})`);
      glow.addColorStop(1, "rgba(25, 12, 4, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      if(models?.lost()){
        models.dispose();models=null;cachedPhase=-1;
        if(surface)surface.dataset.depth="2d";
      }
      if (!models && cachedPhase !== chapter) {
        const ctx = paperLayer.getContext("2d");
        if (!ctx) return;
        cachedPhase = chapter;
        ctx.clearRect(0,0,width,height);
        // The book is projected from the spine. Raised page edges and the
        // turning sheet share the same curved paper profile.
        ctx.save();
        ctx.translate(x,y);
        ctx.scale(size,size);
        ctx.rotate(angle);
        const shadow=ctx.createRadialGradient(0,.15,0,0,.15,.55);
        shadow.addColorStop(0,"#000c"); shadow.addColorStop(1,"#0000");
        ctx.fillStyle=shadow;ctx.save();ctx.scale(1,.48);ctx.fillRect(-.6,-.4,1.2,1.2);ctx.restore();
        const depth = pitch*.43;
        function sheet(side:number, z:number, breadth:number, lift:number, color:string|CanvasGradient, edge:string) {
          if(!ctx)return;
          ctx.beginPath();
          for(let border=0;border<2;border++){
            for(let j=0;j<=32;j++){
              const t=border?1-j/32:j/32;
              const d=(border-.5)*depth;
              const arch=.079*Math.sin(t*2.7)+.043*t;
              const py=d+z-arch-(1-opening)*t*.36-lift*t*(1+.1*Math.sin(t*4));
              const px=side*t*breadth*(1+d*.73)*(.08+.92*opening)+d*.09;
              if(!border&&!j)ctx.moveTo(px,py);else ctx.lineTo(px,py);
            }
          }
          ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=.0015;ctx.stroke();
        }
        for(const side of [-1,1]){
          sheet(side,.076,.495,0,"#35190e","#c77e3b");
          sheet(side,.066,.495,0,"#6e371d","#e9ac5d");
          sheet(side,.057,.49,0,"#361c12","#965624");
          for(let i=14;i>0;i--)sheet(side,i*.0038,.465+i*.0008,0,i%3?"#c48f52":"#976033","#6b3e2066");
          const paper=ctx.createLinearGradient(0,0,side*.47,0);
          for(const [at,col] of [[0,"#673414"],[.045,"#d99445"],[.19,"#ffe7ac"],[.56,"#f0cd8b"],[.94,"#b78249"],[1,"#ffdda0"]] as const)paper.addColorStop(at,col);
          sheet(side,0,.47,0,paper,"#ecc588");
          ctx.strokeStyle="#75422276";ctx.lineWidth=.0018;
          for(let l=0;opening>.93 && l<21;l++){
            const d=(l/20-.5)*depth*.76;
            ctx.beginPath();
            for(let j=0;j<=22;j++){
              const t=.14+j/22*(l%6===5?.5:.74);
              const px=side*t*.47*(1+d*.73)+d*.09;
              const py=d-.079*Math.sin(t*2.7)-.043*t;
              if(j)ctx.lineTo(px,py);else ctx.moveTo(px,py);
            }
            ctx.stroke();
          }
        }
        if(turn>.001 && turn<Math.PI-.001){
          const fold=ctx.createLinearGradient(0,0,0,-.47);
          fold.addColorStop(0,"#bf7b35");fold.addColorStop(.58,"#ffdfa0");fold.addColorStop(1,"#fff0cc");
          sheet(Math.cos(turn),-.002,.47,Math.sin(turn)*.36,fold,"#ffe7af");
        }
        ctx.restore();
      }
      // The spark becomes a seed, then a sapling. Reversing scroll
      // retraces the same branch geometry and leaf trajectories.
      const ease=(a:number,b:number)=>{
        const k=clamp((phase-a)/(b-a));
        return k*k*(3-2*k);
      };
      const garment=ease(4.2,4.87)-ease(5.14,5.86);
      const book=(1-ease(.25,.87)+ease(3.54,3.98)-garment)*opening;
      if(garment && hoodie.naturalWidth){
        ctx.save();
        ctx.translate(x,y-size*.09);
        ctx.rotate((phase-5)*.8);
        ctx.globalAlpha=garment;
        const w=Math.min(size*1.12,height*(mobile?.33:.72))*(.4+.6*garment);
        ctx.drawImage(hoodie,-w/2,-w/2,w,w);
        ctx.restore();
      }
      const depth=models?.paint(ctx,x,y,size,chapter,book,motion.matches?0:cursorX,mobile);
      ctx.globalAlpha=book;
      if(!depth)ctx.drawImage(paperLayer,0,0,width,height);
      ctx.globalAlpha=1;
      if(!depth && phase>.14 && phase<4){
        const c=ctx;
        const grow=ease(1.34,2.1), crown=ease(2,2.94), fall=ease(3.12,3.98);
        const unit=Math.min(size,mobile?height*.32:height*.71);
        c.save();
        c.translate(x,y+unit*(-.34*Math.sin(Math.PI*ease(.16,1.52))+.16*grow));
        c.scale(unit,unit);
        c.lineCap="round";
        const alpha=ease(.14,.66);
        const line=(d:string,w:number,col:string)=>{
          c.lineWidth=w;c.strokeStyle=col;c.stroke(new Path2D(d));
        };
        function leaf(px:number,py:number,theta:number,r:number,id:number){
          const f=clamp(fall*1.25-(id%8)*.033);
          c.save();
          c.translate(px*(1-f)+f*((id%13)-6)*.059+.17*Math.sin(f*Math.PI+id)*Math.sin(f*Math.PI),py*(1-f)-f*.21);
          c.rotate(theta+f*3.1+.05*Math.sin(time*1.2+id));
          c.scale(r,r);
          c.globalAlpha=alpha*(1-f*f);
          const paint=c.createLinearGradient(0,-.3,0,.3);
          paint.addColorStop(0,id%4===0?"#ffe396":"#dbd879");
          paint.addColorStop(.5,id%3===0?"#db9937":"#86a45a");
          paint.addColorStop(1,"#335b39");
          c.fillStyle=f>.65?"#ffdfa0":paint;
          c.fill(new Path2D(f>.65?"M0 -.31H1V.31H0Z":"M0 0 Q.33 -.56 1 0 Q.46 .54 0 0"));
          line("M0 0 Q.4 -.035 .94 0",.018,"#ffeda1");
          c.restore();
        }
        c.globalAlpha=alpha*(1-fall);
        const soil=ease(1,1.65);
        if(soil){
          c.save();c.scale(soil,soil);
          for(let j=0;j<90;j++){
            const t=j/89-.5;
            c.fillStyle=j%3?"#9e6d39":"#f2ce88";
            c.beginPath();c.arc(t*.86,.025+Math.sin(j*24)*.014+t*t*.15,.002+(j%5)*.0008,0,7);c.fill();
          }
          for(const s of [-1,1]){
            c.save();c.scale(s,1);
            line("M0 0 Q.02 .08 .12 .11 T.27 .18",.004,"#dda350");
            line("M.06 .087 Q.1 .13 .095 .23 M.15 .12 Q.21 .1 .33 .14",.002,"#b37a46");c.restore();
          }
          c.restore();
        }
        if(grow){
          c.save();c.scale(grow,grow);
          line("M0 .015 C-.065 -.17 .07 -.23 0 -.405",.016+.025*crown,"#966735");
          line("M-.005 .015 C-.073 -.17 .063 -.23 -.008 -.405",.009,crown>.55?"#ffca73":"#bbcf69");
          c.restore();
          leaf(.009*grow,-.282*grow,-.52,.23*grow*(1-.73*crown),1);
          leaf(0,-.39*grow,-2.61,.21*grow*(1-.73*crown),2);
        }
        if(crown){
          function branch(u:number,v:number,t:number,len:number,depth:number,id:number){
            const k=clamp(crown*4-(4-depth)*.84);
            if(!k)return;
            const a=u+Math.cos(t)*len*k,b=v+Math.sin(t)*len*k;
            c.globalAlpha=alpha*(1-fall);
            line("M"+u+" "+v+" Q"+(u*.6+a*.4+.018*Math.sin(id))+" "+(v*.36+b*.64)+" "+a+" "+b,.0022*depth+.002,"#dcaa62");
            if(depth>1){
              branch(a,b,t-.48+.17*Math.sin(id),len*.74,depth-1,id*2);
              branch(a,b,t+.55,len*.76,depth-1,id*2+1);
            }
            if(depth<3)for(let i=-1;i<=1;i++)leaf(a,b,t+i*.94,k*(.045+.023*Math.sin(id*5+i)),id+i+5);
          }
          for(let j=0;j<7;j++)branch(0,-.20-j*.033,-1.57+(j%2?1:-1)*(1.26-.18*j),.145,4,j+1);
        }
        const radius=(.012+.113*ease(.23,.96))*(1-.77*ease(1.06,1.8))*(1-.92*crown);
        c.globalAlpha=alpha*(1-fall);
        c.rotate(.68+2*(1-ease(.25,1.2)));c.scale(radius,radius);
        const shell=c.createRadialGradient(-.36,-.4,.02,0,0,1.15);
        shell.addColorStop(0,"#fff8c4");shell.addColorStop(.32,"#eeb457");shell.addColorStop(.75,"#964319");shell.addColorStop(1,"#321c0e");
        const shape=new Path2D("M0 -1.32 C-.35 -.84 -1.22 .21 -.55 .88 Q0 1.36 .55 .88 C1.22 .21 .35 -.84 0 -1.32");
        c.fillStyle=shell;c.fill(shape);c.lineWidth=.026;c.strokeStyle="#f8cb7f";c.stroke(shape);
        for(let i=-5;i<=5;i++)line("M0 -1.24 Q"+i*.254+" .26 0 1.06",.009,"#71381399");
        c.restore();
      }
      if(chapter>5.04 && chapter<7){
        const f=ramp(5.04,6),g=ramp(6,7);
        ctx.save();ctx.translate(x+size*(.16*(1-f)+.2*Math.sin(g*Math.PI)),y-size*(.49-.39*f+.04*g));
        ctx.rotate(-1.1+f*1.52+g*2.58);
        const r=size*(.05+.28*f);
        ctx.scale(r,r);ctx.globalAlpha=(1-g)*ramp(5.04,5.55);
        const paint=ctx.createLinearGradient(0,-.55,0,.55);
        paint.addColorStop(0,"#fff3b7");paint.addColorStop(.48,"#dc9636");paint.addColorStop(1,"#87441a");
        ctx.fillStyle=paint;
        const path=new Path2D();path.moveTo(-.87,0);
        path.bezierCurveTo(-.52,-.65,.29,-.65,.87,0);
        path.bezierCurveTo(.29,.65,-.52,.65,-.87,0);ctx.fill(path);
        ctx.strokeStyle="#fff1b1";ctx.lineWidth=.012;
        ctx.beginPath();ctx.moveTo(-1.08,0);ctx.lineTo(.86,0);
        for(let i=-5;i<5;i++)for(const dir of [-1,1]){
          ctx.moveTo(i*.135,0);ctx.lineTo(i*.135+.18,dir*(.41-.012*i*i));
        }
        ctx.stroke();
        ctx.globalAlpha=Math.sin(g*Math.PI);
        ctx.fillStyle="#fff4d8";ctx.fillRect(-.67,-.85,1.34,1.7);
        ctx.fillStyle="#714426";for(let i=0;i<15;i++)ctx.fillRect(-.48,-.62+i*.08,.92,.012);
        ctx.restore();
      }
      if(phase>4 && phase<5){
        const u=ease(4.02,4.93);
        ctx.save();ctx.textAlign="center";ctx.fillStyle="#fff3cd";
        ctx.shadowColor="#703406";ctx.shadowBlur=6;
        ctx.globalAlpha=Math.sin(Math.PI*u);
        ["NOBODY CARES.","JUST WIN."].forEach((word,row)=>{
          [...word].forEach((ch,j)=>{
            const q=(j-(word.length-1)/2);
            const a=q*.032*(1-u)+q*.017*u;
            const h=Math.sin(u*Math.PI)*(.16+.27*(1+Math.cos(j*2.47))*.5);
            ctx!.font="bold "+size*(.03+.032*Math.sin(u*Math.PI))+"px Arial";
            ctx!.fillText(ch,x+size*(a+Math.sin(j+u*5)*h*.58),y+size*(row*.034-.17-h));
          });
        });
        ctx.restore();
      }
      ctx.globalAlpha=book;

      ctx.globalCompositeOperation = "lighter";
      for (let layer = 0; layer < 9; layer++) {
        const f = layer / 8;
        const h = flameHeight * (1 - f * .4) * (1 + .06 * Math.sin(time * 2.4 + layer));
        const w = flameWidth * (1 - f * .55);
        const offset = Math.sin(time * 1.5 + layer * .85) * w * .55;
        const tip = x + offset + Math.sin(time * 2.8 + layer) * w * .65;
        const gradient = ctx.createLinearGradient(x, y, x, y - h);
        gradient.addColorStop(0, `rgba(255, 205, 115, ${.14 + f * .06})`);
        gradient.addColorStop(.25, `rgba(255, 104, 22, ${.19 - f * .07})`);
        gradient.addColorStop(.65, "rgba(218, 48, 9, .09)");
        gradient.addColorStop(1, "rgba(170, 34, 3, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(x - w * .28, y);
        ctx.bezierCurveTo(x - w * 1.3, y - h * .22, x + offset - w * .8, y - h * .45, tip, y - h);
        ctx.bezierCurveTo(tip - w * .42, y - h * .52, x + w * 1.2, y - h * .36, x + w * .28, y);
        ctx.closePath();
        ctx.fill();
      }
      const core = Math.max(14, scale * (.03 + energy * .105));
      ctx.globalAlpha = .95*book;
      ctx.drawImage(texture, x - core, y - core, core * 2, core * 2);
      ctx.globalAlpha = 1;

      if (delta > 0) {
        const target = Math.round(12 + energy * 62);
        if (sparks.length < target) {
          for (let i = 0; i < Math.min(3, target - sparks.length); i++) {
            sparks.push({ x: (Math.random() - .5) * .15, y: 0, life: 1.4 + Math.random() * 2.9, age: 0, speed: .1 + Math.random() * .23, drift: (Math.random() - .5) * .13, size: .004 + Math.random() * .012 });
          }
        }
        for (let i = sparks.length - 1; i >= 0; i--) {
          sparks[i].age += delta;
          if (sparks[i].age > sparks[i].life) sparks.splice(i, 1);
        }
      }
      for (const p of sparks) {
        const opacity = Math.sin(Math.PI * p.age / p.life) * .87;
        const px = x + cursorX*p.age*19 + scale * (p.x + p.age * p.drift + Math.sin(p.age * 3 + p.drift * 20) * .035) * (.5 + energy);
        const py = y - scale * p.age * p.speed * (.45 + energy * .75);
        const s = Math.max(2, scale * p.size);
        ctx.globalAlpha = opacity*(.16+.84*book);
        ctx.drawImage(texture, px - s, py - s, s * 2, s * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if(chapter>8.38){
        ctx.save();ctx.globalAlpha=ramp(8.38,8.96);
        ctx.translate(x,y-size*.37);ctx.rotate(.47);
        ctx.scale(size*.065,size*.065);
        ctx.shadowBlur=15;ctx.shadowColor="#ff9025";ctx.fillStyle="#d99836";ctx.strokeStyle="#fff6c1";ctx.lineWidth=.09;
        const seed=new Path2D("M0 -1.32 C-.35 -.84 -1.22 .21 -.55 .88 Q0 1.36 .55 .88 C1.22 .21 .35 -.84 0 -1.32");
        ctx.fill(seed);ctx.stroke(seed);ctx.restore();
      }
    }

    function tick(now: number) {
      raf = 0;
      if (!active || motion.matches || document.hidden) { previous = 0; return; }
      const dt = previous ? Math.min((now - previous) / 1000, .05) : .016;
      previous = now;
      time += dt;
      draw(dt);
      raf = requestAnimationFrame(tick);
    }
    function sync() {
      updateProgress();
      if (motion.matches) { cancelAnimationFrame(raf); raf = 0; progress = .46; draw(0); }
      else if (active && !document.hidden && !raf) raf = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => { active = entry.isIntersecting; if (!active) { cancelAnimationFrame(raf); raf = 0; previous = 0; } else sync(); });
    observer.observe(root);
    const resize = new ResizeObserver(measure);
    resize.observe(frame);
    window.addEventListener("scroll", sync, { passive: true });
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    measure();
    sync();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove",point);
      sound?.removeEventListener("click",toggleSound);
      void audio?.close();
      disposed=true;models?.dispose();
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", sync);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      root.querySelectorAll<HTMLElement>("[style]").forEach(node => node.style.removeProperty("--read"));
      root.style.removeProperty("--wf-progress");
    };
  }, []);

  return (
    <section ref={section} className="wf-story" aria-label="Wachstumsfeuer – von einem Gedanken zur Veränderung">
      <div ref={stage} className="wf-stage" aria-hidden="true">
        <div className="wf-flame-halo" />
        <canvas ref={canvas} className="wf-canvas" />
        <div className="wf-stage-shade" />
        <div className="wf-progress"><span /></div>
      </div>
      <div className="wf-story-copy" id="anfang">
        <div className="wf-controls"><button type="button" className="wf-sound" aria-pressed="false">Ton an</button><a href="#themen">Zum Inhalt ↓</a></div>
        <div className="wf-chapter">
          <div className="wf-chapter-inner">
            <p className="wf-kicker">Lesen &amp; wachsen</p>
            <h1 className="display">Gedanken, die ein <em>Feuer</em> entfachen.</h1>
            <p>Bücher, Gedanken und Impulse für ein bewusstes Leben. Alles beginnt mit einem Funken.</p>
            <div className="wf-actions"><Link href="/buecher" className="wf-button">Bücher entdecken <span aria-hidden="true">→</span></Link><a className="wf-outline" href="#funke">Geschichte starten <span aria-hidden="true">↓</span></a></div>
          </div>
        </div>
        <div id="funke" className="wf-chapter"><div className="wf-chapter-inner">
          <p className="wf-kicker">Das Buch</p><h2 className="display">Du schlägst eine <em>Seite auf.</em></h2>
          <p>Du wolltest nur noch ein paar Zeilen lesen. Dann bleibst du an einem Satz hängen.</p>
        </div></div>
        <div className="wf-chapter">
          <div className="wf-chapter-inner">
            <p className="wf-kicker">Der Samen</p>
            <h2 className="display">Ein Gedanke<br />kann alles <em>verändern.</em></h2>
            <p>Am nächsten Morgen erinnerst du dich noch daran. Was wäre, wenn du heute etwas anders machst?</p>
            <Link className="wf-text-link" href="/buecher">Neue Gedanken entdecken <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="wf-chapter"><div className="wf-chapter-inner">
          <p className="wf-kicker">Unter der Oberfläche</p><h2 className="display">Zuerst wachsen die <em>Wurzeln.</em></h2>
          <p>Abends bleibt das Handy in der Küche. Auf deinem Nachttisch liegt jetzt ein Buch.</p>
        </div></div>
        <div className="wf-chapter">
          <div className="wf-chapter-inner">
            <p className="wf-kicker">Das Wachstum</p>
            <h2 className="display">Nicht nur lesen.<br /><em>Danach leben.</em></h2>
            <p>Erst eine Seite. Dann ein Kapitel. Irgendwann freust du dich schon morgens auf die halbe Stunde, die abends dir gehört.</p>
            <a className="wf-button" href="#themen">Finde deinen nächsten Impuls <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
