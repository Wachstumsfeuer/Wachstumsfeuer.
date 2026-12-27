// A small moving heat field shared across all book scenes.
export function createFire(){
  const canvas=document.createElement("canvas");
  const w=120,h=192;
  canvas.width=w;canvas.height=h;
  const c=canvas.getContext("2d")!;
  const pixels=c.createImageData(w,h), data=pixels.data;
  const grid=Float32Array.from({length:4096},()=>Math.random()*2-1);
  function noise(x:number,y:number){
    const i=Math.floor(x),j=Math.floor(y);
    let u=x-i,v=y-j;
    u*=u*(3-2*u);v*=v*(3-2*v);
    const a=(j&63)*64,b=((j+1)&63)*64,l=i&63,r=(i+1)&63;
    return (grid[a+l]*(1-u)+grid[a+r]*u)*(1-v)+(grid[b+l]*(1-u)+grid[b+r]*u)*v;
  }
  let last=-1;
  return function fire(t:number){
    if(t-last<1/30)return canvas;
    last=t;
    for(let j=0;j<h;j++){
      const z=1-j/h, flow=z*5-t*3.1;
      const wind=z*(.29*Math.sin(flow*1.6)+.21*noise(17,flow))+.07*noise(32,flow*2);
      const base=Math.min(1,(1-z)*18,z*10);
      for(let i=0;i<w;i++){
        const x=i*2/w-1-wind;
        const curl=noise(x*4+10,flow);
        const fine=noise(x*10+curl,flow*2.15);
        const edge=noise(x*23+fine*1.3,flow*4.25);
        const d=Math.abs(x+.12*curl+.047*fine);
        const heat=.98-z*1.21-d*(1.56+.21*z)+(.38*curl+.21*fine+.085*edge)*(.34+z)
          -.32*Math.exp(-z*20);
        const k=(j*w+i)*4;
        data[k]=255;data[k+1]=60+heat*355;data[k+2]=8+Math.max(0,heat-.36)*520;
        data[k+3]=(heat+.14)*735*base*Math.min(1,i/10,(w-i)/10);
      }
    }
    c.putImageData(pixels,0,0);return canvas;
  };
}
