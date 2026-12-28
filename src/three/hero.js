import * as T from "three";
import { FAM } from "../data/families.js";
import { reduce } from "../lib/motion.js";
import { state } from "../state.js";
import { cut, trim } from "./arch.js";
import { make } from "./bottle.js";
import { goldM, plaster } from "./materials.js";
import { drag, ease, stageFor } from "./stage.js";
import { shadow } from "./textures.js";
import { water } from "./water.js";

/* ---- Accueil : le logo devenu paysage ---- */
export const buildHero=()=>{
 const top=document.getElementById("top"),arch=document.getElementById("arch"),H=stageFor(top,arch,5.9,13);
 H.sc.fog=new T.Fog(0x14382f,24,95);
 {const c=document.createElement("canvas");c.width=c.height=1024;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,1024);g.addColorStop(0,"#050f0d");g.addColorStop(.62,"#0a211c");g.addColorStop(.84,"#1c4538");g.addColorStop(.92,"#4d6a4b");g.addColorStop(.97,"#a58d52");x.fillStyle=g;x.fillRect(0,0,1024,1024);
  let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<420;i++){x.fillStyle=`rgba(255,244,214,${.2+rnd()*.7})`;const r=.4+rnd()*.8;x.beginPath();x.arc(rnd()*1024,rnd()*820,r,0,7);x.fill()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(210,200),new T.MeshBasicMaterial({map:t,fog:false}));m.position.set(0,96,-88);H.sc.add(m)}
 const range=(z,h,seed,col)=>{const g=new T.PlaneGeometry(150,20,96,14);g.rotateX(-Math.PI/2);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),k=1-Math.abs(p.getZ(i))/10;const r=(a,b)=>1-Math.abs(Math.sin(x*a+b+seed));
   p.setY(i,Math.max(-.5,k*h*(.5*r(.105,0)+.3*r(.23,1.7)+.2*r(.61,p.getZ(i)*.4))+(Math.sin(x*3.1+p.getZ(i)*2.3+seed)*.22)*k))}
  g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,flatShading:true,roughness:.95,envMapIntensity:.35}));m.position.z=z;H.sc.add(m)};
 range(-62,17,.35,0x3f6d5c);range(-40,8.5,2.2,0x1d4639);
 const moonL=new T.DirectionalLight(0xffdf9c,2.4);moonL.position.set(-9,9,-6);H.sc.add(moonL);
 const drop=new T.Mesh(new T.SphereGeometry(1.15,40,28),new T.MeshBasicMaterial({color:0xffe3a0,fog:false}));
 drop.scale.setScalar(.95);drop.position.set(0,11.3,-50);H.sc.add(drop);
 {const s=new T.Shape();cut(s,2.55,3.2);s.holes.push(cut(new T.Path(),2.05,3.2));const g=new T.ExtrudeGeometry(s,{depth:.8,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:40});
  const m=new T.Mesh(g,plaster(0x2f6655,1.1));m.position.z=-1.9;H.sc.add(m,trim(2.05,3.2,.045,-1.06),trim(2.55,3.2,.03,-1.06))}
 const disc=()=>{const g=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(1.15,1.2,.2,8),plaster(0x2a5e4e));b.position.y=.02;b.rotation.y=Math.PI/8;const r=new T.Mesh(new T.TorusGeometry(1.14,.022,8,8),goldM);r.rotation.set(Math.PI/2,0,Math.PI/8);r.position.y=.125;g.add(b,r,Object.assign(shadow(1.9,.13)));return g};
 const all=FAM.map(make),lift=new T.Group(),hold=new T.Group();H.sc.add(lift);lift.add(disc(),hold);hold.position.y=.13;
 all.forEach(b=>{b.visible=false;hold.add(b)});
 H.water=water(H,170,110,-42);
 const DOWN=-5;let yaw=-.3,want=-.3,clock=0,y=reduce?0:DOWN,next=0,shown=0,px=0,py=0,mx=0,my=0,sp=0;
 const put=i=>{shown=i;all.forEach((b,j)=>b.visible=j===i)};
 state.hero={set(i){next=i;if(reduce)put(i)}};
 if(matchMedia("(hover:hover)").matches&&!reduce)top.addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 H.frame=dt=>{clock+=dt;const y0=y;
  if(next!==shown){y-=dt*7.5;if(y<=DOWN){y=DOWN;put(next);yaw=want-2.6}}else y=ease(y,0,2.6,dt);
  H.water.u.time.value=clock;H.water.u.amp.value=ease(H.water.u.amp.value,dt?Math.min(1,Math.abs(y-y0)/dt*.45):0,2.2,dt);
  lift.position.y=y;yaw=ease(yaw,want,2.6,dt);sp=ease(sp,reduce?0:Math.min(1,scrollY/Math.max(1,top.offsetHeight)),6,dt);
  hold.rotation.y=yaw+sp*2.4+(reduce?0:Math.sin(clock*.6)*.1);px=ease(px,mx,3,dt);py=ease(py,my,3,dt);
  H.cam.position.set(px*2.2,3.1-py*.9+sp*1.6,13-sp*3.6);H.look.set(0,2.72,0);H.cam.lookAt(H.look);H.cam.updateProjectionMatrix()};
 drag(H.ren.domElement,d=>{want+=d*.011;yaw+=d*.011});
 arch.querySelectorAll("svg.bottle").forEach(e=>e.remove());
 H.ren.domElement.setAttribute("role","img");
 return {H,all,hold,put,start(){put(state.cur);next=state.cur}};
};
