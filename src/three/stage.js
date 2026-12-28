import * as T from "three";
import { reduce } from "../lib/motion.js";
import { DARK } from "./constants.js";
import { envFor } from "./env.js";

/* une scène = un canvas plein cadre, calé sur un élément de la page */
export const stageFor=(host,anchor,tall,dist)=>{const ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.08;
 const sc=new T.Scene();sc.environment=envFor(ren);sc.background=new T.Color(DARK);const cam=new T.PerspectiveCamera(30,1,.5,160);
 const l=new T.DirectionalLight(0xfff1d6,1.7);l.position.set(3,6,7);sc.add(l);host.prepend(ren.domElement);
 const st={ren,sc,cam,on:false,frame(){},look:new T.Vector3(0,tall/2,0),dpr:Math.min(devicePixelRatio,1.75)};
 const draw=()=>{if(st.water)st.water.draw();ren.render(sc,cam)};
 const size=()=>{const h=host.getBoundingClientRect(),a=anchor.getBoundingClientRect();if(!h.width||!a.height)return;const W=h.width,Hh=h.height;
  ren.setPixelRatio(st.dpr);ren.setSize(W,Hh,false);cam.aspect=W/Hh;const fitW=Math.min(1,a.width/a.height/(st.ratio||.68));
  cam.fov=2*Math.atan(tall*Hh/(a.height*fitW)/2/dist)*180/Math.PI;
  cam.setViewOffset(W,Hh,W/2-(a.left-h.left+a.width/2),Hh/2-(a.top-h.top+a.height/2),W,Hh);
  if(st.water)st.water.size(W*st.dpr,Hh*st.dpr);st.frame(0);draw()};
 let last=0,n=0,sum=0;const loop=t=>{if(!st.on)return;const raw=t-last,dt=Math.min(raw/1000,.05);last=t;
  if(n<50&&raw<400){n++;sum+=raw;if(n===50&&sum/n>30&&st.dpr>1){st.dpr=1;size()}}
  st.frame(dt);draw();requestAnimationFrame(loop)};
 st.size=size;st.run=()=>{size();const ro=new ResizeObserver(size);ro.observe(host);ro.observe(anchor);
  const io=new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!st.on){st.on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)st.on=false});io.observe(host)};
 return st};

export const drag=(el,move,end)=>{let x=null;el.addEventListener("pointerdown",e=>{x=e.clientX;el.setPointerCapture(e.pointerId)});
 el.addEventListener("pointermove",e=>{if(x===null)return;move(e.clientX-x);x=e.clientX});
 for(const n of ["pointerup","pointercancel"])el.addEventListener(n,()=>{if(x!==null){x=null;end&&end()}})};
export const ease=(a,b,k,dt)=>reduce?b:a+(b-a)*(1-Math.exp(-k*dt));
