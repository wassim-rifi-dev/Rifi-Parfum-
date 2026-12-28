import * as T from "three";
import { citrus, grain, rings } from "./textures.js";

/* ---- Matières de chaque type ---- */
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.6,...o});
const M=(g,m,sx=1,sy=1,sz=1)=>{const o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);return o};
const nug=new T.IcosahedronGeometry(.2,1),ball=new T.SphereGeometry(.2,28,20),stick=new T.CylinderGeometry(.085,.085,.85,16),log=new T.CylinderGeometry(.14,.14,.62,14),sl=new T.CylinderGeometry(.32,.32,.07,44);
const leafG=(()=>{const s=new T.Shape();s.moveTo(0,-.45);s.quadraticCurveTo(.3,-.05,0,.5);s.quadraticCurveTo(-.3,-.05,0,-.45);const g=new T.ShapeGeometry(s,18),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getY(i)**2*.5+Math.abs(p.getX(i))*.5);g.computeVertexNormals();return g})();
const amber=new T.MeshPhysicalMaterial({color:0xd9861c,roughness:.12,clearcoat:1,emissive:0xa04c05,emissiveIntensity:.55,flatShading:true}),vanilla=std(0x2a160c,{roughness:.4}),
 sea=new T.MeshPhysicalMaterial({color:0x6fb4ff,roughness:.04,clearcoat:1,metalness:.15,transparent:true,opacity:.72}),peb=std(0x8b9a9e,{roughness:.5}),
 oudM=std(0xffffff,{map:grain("#6b3a1c","#35190a")}),cin=std(0xa5562a,{side:T.DoubleSide,roughness:.75}),
 green=std(0x3f8f55,{side:T.DoubleSide,roughness:.45}),mint=std(0x79b98a,{side:T.DoubleSide,roughness:.45}),
 bark=std(0x2b2523,{roughness:.95}),char=std(0xffffff,{map:rings("#a5876a","#4b3524")}),
 lem=std(0xf2c81c,{roughness:.42}),ora=std(0xf08a1c,{roughness:.45}),
 fl=std(0xffffff,{map:citrus("#eec21a","#f8dc55"),roughness:.35}),fo=std(0xffffff,{map:citrus("#ee7f16","#fba52e"),roughness:.35});
const slice=(a,b)=>new T.Mesh(sl,[a,b,b]),logM=()=>new T.Mesh(log,[bark,char,char]);
export const KIT=[
 ()=>[M(nug,amber,1.2,1,1.1),M(stick,vanilla,.35,1.15,.35),M(nug,amber,.8,.9,.7),M(nug,amber,1.4,1.1,1.2),M(stick,vanilla,.35,1,.35),M(nug,amber,.7,.7,.8),M(nug,amber,1,1.2,.9)],
 ()=>[M(ball,sea),M(ball,peb,1.3,.6,1),M(ball,sea,.55,.55,.55),M(ball,sea,1.25,1.25,1.25),M(ball,peb,1,.5,.9),M(ball,sea,.7,.7,.7),M(ball,sea,.4,.4,.4)],
 ()=>[M(new T.BoxGeometry(.28,.6,.2),oudM),M(new T.CylinderGeometry(.08,.08,.8,18,1,true,0,5.4),cin),M(new T.BoxGeometry(.2,.42,.24),oudM),M(new T.BoxGeometry(.3,.5,.22),oudM),M(new T.CylinderGeometry(.08,.08,.7,18,1,true,0,5.4),cin),M(nug,amber,.6,.6,.6),M(new T.BoxGeometry(.18,.46,.16),oudM)],
 ()=>[M(leafG,green,1.2,1.2,1.2),M(leafG,mint,.9,.9,.9),M(leafG,green,.8,.8,.8),M(leafG,mint,1.2,1.2,1.2),M(leafG,green),M(leafG,mint,.7,.7,.7),M(leafG,green,.9,.9,.9)],
 ()=>[logM(),M(nug,bark,.9,.7,.8),logM(),logM(),M(nug,bark,1,.8,.7),M(nug,peb,.6,.5,.6),logM()],
 ()=>[slice(ora,fo),M(ball,lem,1,1.25,1),slice(lem,fl),slice(lem,fl),M(ball,ora,1.25,1.2,1.25),slice(ora,fo),M(leafG,green,.6,.6,.6)]
];
