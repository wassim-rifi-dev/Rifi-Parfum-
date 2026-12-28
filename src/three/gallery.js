import * as T from "three";
import { FAM } from "../data/families.js";
import { tr } from "../lib/i18n.js";
import { reduce } from "../lib/motion.js";
import { askFor } from "../lib/whatsapp.js";
import { state } from "../state.js";
import { cut, trim } from "./arch.js";
import { make } from "./bottle.js";
import { DARK } from "./constants.js";
import { KIT } from "./ingredients.js";
import { goldM, plaster } from "./materials.js";
import { drag, ease, stageFor } from "./stage.js";
import { paint, shadow } from "./textures.js";
import { water } from "./water.js";

const typeButton="flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-[999px] border-[1.5px] border-line bg-transparent py-0 pr-[18px] pl-3 font-ui text-[16px] font-normal leading-[normal] text-ink before:h-5 before:w-5 before:rounded-[50%] before:bg-(--c) before:content-[''] aria-pressed:border-gold aria-pressed:bg-[rgba(210,176,106,.14)] on3d:bg-[rgba(8,24,20,.8)] on3d:aria-pressed:bg-[#3a3a26]";

/* ---- Galerie d'arches ---- */
export const buildGallery=()=>{
 const sec=document.getElementById("parfums"),R=stageFor(sec,document.getElementById("ring"),6.1,14.5),N=FAM.length,W=4.9;R.ratio=.8;
 R.sc.fog=new T.Fog(DARK,15,27);
 const wallG=(()=>{const s=new T.Shape();s.moveTo(-W/2,0);s.lineTo(W/2,0);s.lineTo(W/2,17);s.lineTo(-W/2,17);s.lineTo(-W/2,0);s.holes.push(cut(new T.Path(),1.85,3.3));return new T.ExtrudeGeometry(s,{depth:.7,bevelEnabled:false,curveSegments:40})})(),wallM=plaster(0x1c493c,.5);
 const mix=(a,k)=>new T.Color(a).lerp(new T.Color(DARK),k).getStyle();
 const items=FAM.map((f,i)=>{const p=new T.Group(),wall=new T.Mesh(wallG,wallM);wall.position.z=-2.1;
  const bm=new T.MeshBasicMaterial({map:paint((x,w,h)=>{const g=x.createRadialGradient(w/2,h*.6,6,w/2,h*.55,h*.62);g.addColorStop(0,mix(f.l,.12));g.addColorStop(.4,mix(f.k,.25));g.addColorStop(1,mix(f.k,.85));x.fillStyle=g;x.fillRect(0,0,w,h)}),fog:false});
  const back=new T.Mesh(new T.PlaneGeometry(W,7),bm);back.position.set(0,3,-2.75);
  const pl=new T.Mesh(new T.CylinderGeometry(1.22,1.3,.5,8),plaster(0x2a5e4e));pl.position.y=.2;pl.rotation.y=Math.PI/8;
  const rm=new T.Mesh(new T.TorusGeometry(1.21,.024,8,8),goldM);rm.rotation.set(Math.PI/2,0,Math.PI/8);rm.position.y=.45;
  const b=make(f);b.position.y=.46;b.scale.setScalar(.98);
  const bits=KIT[i]().map((m,j)=>{const a=(.62+j/6*4.9)+.12,up=[2.1,3.5,1.1,2.9,1.6,3.9,2.5][j],r=1.28+(j%2)*.12,rr=.92;
   m.userData={f:[Math.sin(a)*r,.6+up*.92,Math.cos(a)*r*.75],r:[Math.sin(a)*rr,.58,Math.cos(a)*rr],q:[j*1.3,a,j*.7],j};p.add(m);return m});
  p.add(wall,back,trim(1.85,3.3,.04,-1.38),pl,rm,shadow(2.1,.465),b,...[]);R.sc.add(p);return{p,b,bm,bits,spin:0,k:0}});
 R.water=water(R,60,40,8);R.water.u.fade.value.set(0x0a211b);
 let pos=0,goal=0,sel=0,held=false,rt=0;const mod=(a,n)=>((a%n)+n)%n;
 const types=document.getElementById("types"),drawTypes=()=>types.innerHTML=FAM.map((f,i)=>`<button class="${typeButton}" type="button" style="--c:${f.l}" data-i="${i}">${tr(f.n)}</button>`).join("");
 const info=()=>{const f=FAM[sel];for(const [id,v] of [["iN",f.n],["iD",f.d],["iT",f.t],["iM",f.m],["iS",f.s]])document.getElementById(id).textContent=tr(v);
  [...types.children].forEach((b,j)=>b.setAttribute("aria-pressed",j===sel));askFor(f)};
 const land=i=>{sel=i;items[i].spin=reduce?0:-Math.PI*2;info()};
 const go=i=>{let d=mod(i-sel,N);if(d>N/2)d-=N;goal=Math.round(goal)+d;land(mod(i,N))};
 types.addEventListener("click",e=>{const b=e.target.closest("button");if(b)go(+b.dataset.i)});
 const turn=state.turn=d=>go(sel+d);
 drag(R.ren.domElement,d=>{held=true;goal-=d*.0042;pos-=d*.0042},()=>{held=false;goal=Math.round(goal);const n=mod(goal,N);if(n!==sel)land(n)});
 const rc=R.ren.domElement;rc.tabIndex=0;rc.setAttribute("role","img");rc.addEventListener("keydown",e=>{if(e.key==="ArrowRight")turn(1);if(e.key==="ArrowLeft")turn(-1)});
 R.frame=dt=>{rt+=dt;const p0=pos;pos=ease(pos,goal,3.4,dt);const v=dt?(pos-p0)/dt:0;R.water.u.time.value=rt;R.water.u.amp.value=ease(R.water.u.amp.value,Math.min(.5,Math.abs(v)*.3),3,dt);
  R.cam.position.set(Math.max(-1.4,Math.min(1.4,v*.35)),3.5,14.5);R.look.set(0,2.95,0);R.cam.lookAt(R.look);R.cam.updateProjectionMatrix();
  items.forEach((o,i)=>{const x=mod(i-pos+N/2,N)-N/2;o.p.position.x=x*W;o.p.visible=Math.abs(x)<2.95;const on=i===sel&&!held;
   o.k=ease(o.k,on?1:0,on?2.4:4,dt);o.spin=ease(o.spin,0,2.6,dt);o.bm.color.setScalar(.42+.75*o.k);
   o.b.rotation.y=o.spin-Math.max(-.5,Math.min(.5,x*.3))+(on&&!reduce?Math.sin(rt*.7)*.16:0);
   for(const m of o.bits){const u=m.userData,t=u.j*1.7+rt*.8,k=o.k,b=reduce?0:k*.07;m.position.set(u.r[0]+(u.f[0]-u.r[0])*k,u.r[1]+(u.f[1]-u.r[1])*k+Math.sin(t)*b,u.r[2]+(u.f[2]-u.r[2])*k);
    m.rotation.set(u.q[0]+(reduce?0:Math.sin(t*.5)*.35*k),u.q[1]+(reduce?0:rt*.25*k),u.q[2]+k*.6)}})};
 
 return {R,rc,info,drawTypes};
};
