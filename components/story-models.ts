import * as T from "three";

const smooth=(a:number,b:number,x:number)=>T.MathUtils.smoothstep(x,a,b);
const V=T.Vector3;
export function createModels(){
  const target=document.createElement("canvas");
  const gl=target.getContext("webgl2",{alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
  if(!gl)return null;
  const renderer=new T.WebGLRenderer({canvas:target,context:gl,alpha:true,antialias:true});
  renderer.setClearColor(0,0);
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(33,1,.05,30);
  const key=new T.DirectionalLight(0xffecc8,2.4), rim=new T.DirectionalLight(0xffbb60,2);
  key.position.set(-3,6,3);rim.position.set(3,3,-4);
  const lamp=new T.PointLight(0xff8326,1.6,2.4);
  lamp.position.set(0,.42,.12);
  scene.add(key,rim,lamp,new T.HemisphereLight(0xfff8ec,0x765034,1.15));
  let randomSeed=292;
  const rand=()=>((randomSeed=Math.imul(randomSeed,1664525)+1013904223>>>0)/4294967296);
  const textures:T.Texture[]=[];
  function surface(kind:string){
    const c=document.createElement("canvas");c.width=512;c.height=640;
    const g=c.getContext("2d")!;
    g.fillStyle=kind==="leather"?"#502413":kind==="wood"?"#ac7244":"#f5dbab";g.fillRect(0,0,512,640);
    for(let i=0;i<42000;i++){
      g.fillStyle=rand()<.5?"#fff7dd25":"#32130332";
      g.fillRect(rand()*512,rand()*640,rand()*2,kind==="wood"?rand()*62:rand()*3);
    }
    if(kind==="page"){
      g.fillStyle="#54311f";g.textAlign="center";g.font="italic 24px Georgia";g.fillText("Wachstumsfeuer",256,80);
      g.fillRect(194,99,124,1);
      for(let j=0;j<28;j++){
        let x=53;
        while(x<425){
          const n=6+rand()*53;
          g.fillStyle="#432510a1";g.fillRect(x,137+j*15,n,2+rand()*2);x+=n+6;
          if(j%7===6 && x>240)break;
        }
      }
      g.strokeStyle="#916533";g.strokeRect(29,30,454,580);
      const grad=g.createLinearGradient(0,0,512,0);
      grad.addColorStop(0,"#331601bb");grad.addColorStop(.13,"#3d1a0400");
      grad.addColorStop(.92,"#eab96000");grad.addColorStop(1,"#9055254d");
      g.fillStyle=grad;g.fillRect(0,0,512,640);
    }
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    textures.push(tex);return tex;
  }
  const leather=surface("leather"),paper=surface("page"),bark=surface("wood");
  const book=new T.Group(),tree=new T.Group(),seed=new T.Group();
  scene.add(book,tree,seed);
  const material=(color:number,map:T.Texture|null=null)=>new T.MeshStandardMaterial({color,map,side:T.DoubleSide,roughness:.8});
  const gold=material(0xd89343);gold.metalness=.45;
  const cover=material(0xffffff,leather), print=material(0xffffff,paper);
  const sheets=[material(0xc69b61),material(0xffe6b2),material(0x986237)];
  const halves:T.Group[]=[];
  for(const sign of [-1,1]){
    const half=new T.Group();book.add(half);halves.push(half);
    const board=new T.Mesh(new T.BoxGeometry(1.02,.054,1.33),cover);
    board.position.set(sign*.51,-.128,0);half.add(board);
    for(const z of [-.65,.65]){
      const trim=new T.Mesh(new T.BoxGeometry(1.015,.009,.014),gold);
      trim.position.set(sign*.51,-.097,z);half.add(trim);
    }
    for(let j=0;j<=18;j++){
      const geo=new T.PlaneGeometry(1,1,44,2), p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        const u=p.getX(i)+.5,z=-p.getY(i)*1.25;
        p.setXYZ(i,sign*u*(.997-j*.002),-.095+j*.009+.115*Math.sin(u*2.88)*(.16+.84*j/18)+u*.026,z);
      }
      if(sign<0){
        const uv=geo.attributes.uv;
        for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));
      }
      geo.computeVertexNormals();
      const mesh=new T.Mesh(geo,j===18?print:sheets[j%3]);half.add(mesh);
    }
  }
  const page=new T.Mesh(new T.PlaneGeometry(1,1,42,8),print);
  book.add(page);
  const shell=new T.SphereGeometry(1,64,48),pos=shell.attributes.position;
  for(let i=0;i<pos.count;i++){
    const v=pos.getY(i),th=Math.atan2(pos.getZ(i),pos.getX(i));
    const r=(.69-.33*v)*(1+.018*Math.sin(th*23+v*1.2));
    pos.setXYZ(i,pos.getX(i)*r,v+.16*v*v,pos.getZ(i)*r*.83);
  }
  shell.computeVertexNormals();
  const husk=material(0xffcf78,bark);husk.roughness=.38;husk.metalness=.21;
  seed.add(new T.Mesh(shell,husk));
  const scar=new T.Mesh(new T.TorusGeometry(.61,.018,8,64),gold);
  scar.scale.set(1.14,1.63,.8);scar.position.y=.085;seed.add(scar);
  const twigGeo=new T.CylinderGeometry(.69,1,1,8);
  const blade=new T.PlaneGeometry(1,1,8,4),p=blade.attributes.position;
  for(let i=0;i<p.count;i++){
    const t=p.getX(i)+.5,w=p.getY(i)*Math.sin(t*Math.PI);
    p.setXYZ(i,t,.19*Math.sin(t*Math.PI)-.21*Math.abs(w),w*.54);
  }
  blade.computeVertexNormals();
  const timber=material(0xe4c18b,bark);
  const twigs=new T.InstancedMesh(twigGeo,timber,2200);
  const leaves=new T.InstancedMesh(blade,material(0xffffff),4200);
  tree.add(twigs,leaves);twigs.frustumCulled=leaves.frustumCulled=false;
  const segments:{a:T.Vector3,b:T.Vector3,r:number,start:number,span:number}[]=[];
  const foliage:{a:T.Vector3,angle:number,r:number,start:number,tilt:number}[]=[];
  function limb(a:T.Vector3,dir:T.Vector3,len:number,r:number,n:number,start:number,root=false){
    const span=root?.16:.23;
    const b=a.clone().addScaledVector(dir,len);
    segments.push({a,b,r,start,span});
    if(!root && n<=2){
      for(let i=0;i<5;i++)foliage.push({a:b,angle:rand()*6.28,r:.075+rand()*.125,start:start+span+rand()*.2,tilt:rand()*1.5-.46});
    }
    if(n<1)return;
    const theta=rand()*6.28;
    for(let j=0;j<2;j++){
      const az=theta+j*Math.PI;
      const d=dir.clone().multiplyScalar(.69).add(new V(Math.cos(az)*.65,root?-.14:.19+rand()*.37,Math.sin(az)*.65)).normalize();
      limb(b,d,len*(.64+.2*rand()),r*.69,n-1,start+span,root);
    }
  }
  for(let j=0;j<9;j++)limb(new V(),new V(Math.cos(j*2.4),-.32-rand()*.55,Math.sin(j*2.4)).normalize(),.225,.017,3,2.45+rand()*.28,true);
  let base=new V();
  for(let j=0;j<9;j++){
    const end=new V(.048*Math.sin(j*1.09),.16*(j+1),.023*Math.cos(j));
    segments.push({a:base,b:end,r:.066-j*.006,start:3.14+j*.113,span:.125});
    base=end;
    if(j>=2)for(let k=0;k<2;k++){
      const a=j*2.4+k*3.14;
      limb(base,new V(Math.cos(a),.44+j*.06,Math.sin(a)).normalize(),.31,.031,5,4.04+j*.046);
    }
  }
  const dummy=new T.Object3D(),up=new V(0,1,0),vec=new V();
  foliage.forEach((_,i)=>leaves.setColorAt(i,new T.Color([0x92ad43,0x477b32,0xc0c744,0xf5bd51,0x699043][i%5])));
  let last="",res=0;
  const composite=document.createElement("canvas");
  const buffer=composite.getContext("2d")!;
  function paint(c:CanvasRenderingContext2D,x:number,y:number,size:number,ch:number,bookAlpha:number,mouse:number,mobile:boolean){
    if(gl!.isContextLost())return false;
    const id=[ch.toFixed(4),mouse.toFixed(2),size.toFixed(1),mobile].join(",");
    const side=Math.min(900,Math.ceil(size*1.65/64)*64);
    if(res!==side){renderer.setSize(side,side,false);res=side}
    const opening=smooth(.14,.97,ch);
    const rise=smooth(1.24,2.01,ch),fall=smooth(5.43,6.64,ch);
    const b=bookAlpha>.001 && ch<5.4 || bookAlpha>.001 && ch>6.12;
    const seedAlpha=rise*(1-smooth(3.12,3.8,ch));
    const growth=smooth(2.42,3.22,ch)*(1-smooth(5.43,6.12,ch));
    const orbit=.46*Math.sin(ch*2.35)+mouse*.28;
    const extent=size*1.52;
    const shift=ch<1?-.22*(1-opening):0;
    if(last!==id){
      last=id;
      book.visible=b;seed.visible=seedAlpha>.001;tree.visible=growth>.001 && ch<6.12;
      const zoom=.72*Math.sin(Math.PI*ch)**2+.38*Math.exp(-((ch-3)**2)*6);
      const yaw=.27*Math.sin(ch*1.68);
      camera.position.set(Math.sin(yaw)*(5.75-zoom),.14*Math.sin(ch*2),Math.cos(yaw)*(5.75-zoom));
      camera.lookAt(0,0,0);
      timber.emissive.setHex(0xd98839);
      timber.emissiveIntensity=.08+.64*(1-smooth(3.2,4.4,ch));
      book.rotation.set(.46+.33*Math.pow(Math.sin(ch*1.3),2),orbit,-.08*Math.sin(ch*2));
      book.position.y=shift;
      halves.forEach((h,i)=>h.rotation.z=(i?1:-1)*(.055+1.41*(1-opening)));
      const f=ch<1?smooth(.44,1,ch):ch<2?smooth(1,1.7,ch):smooth(6.7,7.44,ch);
      page.visible=f>.01&&f<.99;
      if(page.visible){
        const p=page.geometry.attributes.position,uv=page.geometry.attributes.uv;
        for(let i=0;i<p.count;i++){
          const u=uv.getX(i),v=uv.getY(i),hinge=.055+1.41*(1-opening);
          const a=hinge+(Math.PI-2*hinge)*(f+Math.sin(f*Math.PI)*(.12*(1-u)+.05*v));
          p.setXYZ(i,.955*u*Math.cos(a),.086+.96*u*Math.sin(a)+.11*Math.sin(u*3.1),( .5-v)*1.24);
        }
        p.needsUpdate=true;page.geometry.computeVertexNormals();
      }
      seed.rotation.set(.18,ch*3.45,-.58+Math.sin(ch*4)*.43);
      seed.scale.setScalar((.06+.38*rise)*(1-.81*smooth(2.17,3.4,ch)));
      seed.position.y=.41*Math.sin(Math.PI*smooth(1.23,2.92,ch))-.16*smooth(2.4,3,ch);
      tree.rotation.y=ch*1.71+mouse*.3;
      tree.position.y=-.16-.24*smooth(3,4,ch)-.62*smooth(5.1,6.08,ch)-.11*smooth(5,5.46,ch);
      tree.scale.setScalar((mobile?.71:.88)*(1+.045*smooth(4.7,6,ch)));
      if(tree.visible){
        const age=ch+1.05*smooth(4.02,4.98,ch);
        let k=0;
        for(const s of segments){
          const t=smooth(s.start,s.start+s.span,age);if(!t)continue;
          vec.subVectors(s.b,s.a);const l=vec.length()*t;
          dummy.position.copy(s.a).addScaledVector(vec,t/2);
          dummy.quaternion.setFromUnitVectors(up,vec.normalize());
          const r=s.r*(s.start<3.14?1.12:.32+.68*smooth(4,5,ch));
          dummy.scale.set(r,l*1.14,r);dummy.updateMatrix();twigs.setMatrixAt(k++,dummy.matrix);
        }
        twigs.count=k;twigs.instanceMatrix.needsUpdate=true;
        k=0;
        for(const q of foliage){
          const t=smooth(q.start,q.start+.22,age);if(!t)continue;
          dummy.position.copy(q.a);dummy.rotation.set(.32,q.angle,q.tilt,"YXZ");
          dummy.scale.setScalar(t*q.r);dummy.updateMatrix();leaves.setMatrixAt(k++,dummy.matrix);
        }
        for(const sign of [-1,1]){
          const t=smooth(3.52,4,ch)*(1-smooth(4.1,4.63,ch));
          dummy.position.set(0,(sign>0?.77:1.04)*t,0);
          dummy.rotation.set(1.1,-tree.rotation.y+(sign>0?0:Math.PI),.41,"YXZ");
          dummy.scale.setScalar(.68*t);dummy.updateMatrix();leaves.setMatrixAt(k++,dummy.matrix);
        }
        leaves.count=k;leaves.instanceMatrix.needsUpdate=true;
      }
      // Composite each model separately so the outgoing object can fade
      // without changing the opacity or occlusion of the next one.
      if(composite.width!==side)composite.width=composite.height=side;
      buffer.clearRect(0,0,side,side);
      const layers=[book,tree,seed];
      const weights=[b?bookAlpha:0,growth,seedAlpha];
      layers.forEach(o=>o.visible=false);
      layers.forEach((o,i)=>{
        if(weights[i]<=.001)return;
        o.visible=true;
        lamp.intensity=o===book?1.9:.19;
        renderer.render(scene,camera);
        buffer.globalAlpha=Math.min(1,weights[i]);
        buffer.drawImage(target,0,0);
        o.visible=false;
      });
    }
    c.drawImage(composite,x-extent/2,y-extent/2,extent,extent);
    return true;
  }
  return {paint,lost:()=>gl!.isContextLost(),dispose(){
    scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose();if(o instanceof T.InstancedMesh)o.dispose()}});
    textures.forEach(t=>t.dispose());renderer.dispose();
  }};
}
