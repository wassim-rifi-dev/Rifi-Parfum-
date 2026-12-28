import * as T from "three";
import { GOLD } from "./constants.js";
import { pyr, bead, around, profile } from "./geometry.js";
import { labelTex } from "./label.js";
import { liqTex } from "./textures.js";

/* étiquettes à redessiner au changement de langue */
export const labels=[];
export const make=f=>{const g=new T.Group(),cap=new T.Group();
 
 const liq=new T.MeshPhysicalMaterial({map:liqTex(f),roughness:.2,clearcoat:1,clearcoatRoughness:.04,emissive:0xffffff,emissiveMap:liqTex(f),emissiveIntensity:.42,envMapIntensity:.6});
 /* reflets seuls : lumière ajoutée, transparence de la page conservée */
 const glass=new T.MeshPhysicalMaterial({color:0,roughness:.04,clearcoat:1,envMapIntensity:1.5,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor});
 const crystal=new T.MeshPhysicalMaterial({color:0xe4ebe6,metalness:.85,roughness:.1,flatShading:true,transparent:true,opacity:.62});
 const chrome=new T.MeshStandardMaterial({color:f.cap?0x4a3431:0xe6e6ea,metalness:1,roughness:.16});
 const studs=new T.MeshStandardMaterial({color:f.cap?0x8a6a63:0xffffff,metalness:1,roughness:.06});
 const add=(geo,mat,y,p=g)=>{const m=new T.Mesh(geo,mat);m.position.y=y;p.add(m);return m};
 add(new T.CylinderGeometry(.56,.52,1.98,64),liq,1.86);
 add(new T.CylinderGeometry(.55,.55,.78,48),new T.MeshPhysicalMaterial({color:0xa9bdb5,metalness:.5,roughness:.2,transparent:true,opacity:.45}),.44);
 g.add(around(pyr,crystal,6,28,.625,.13,.135));g.add(around(pyr,crystal,2,28,.625,2.6,.135));
 const gl=add(profile,glass,0);gl.renderOrder=3;
 const lab=add(new T.CylinderGeometry(.645,.645,1.42,64,1,true,-.95,1.9),(m=>{const k=new T.MeshStandardMaterial({map:m,emissive:0xffffff,emissiveMap:m,emissiveIntensity:.22,roughness:.42,metalness:.2,envMapIntensity:.8});labels.push([k,f]);return k})(labelTex(f)),1.72);lab.renderOrder=4;
 const gm=new T.MeshStandardMaterial({color:GOLD,metalness:1,roughness:.2});
 add(new T.CylinderGeometry(.3,.33,.14,40),gm,3.03);add(new T.CylinderGeometry(.17,.17,.24,32),gm,3.2);
 const noz=add(new T.CylinderGeometry(.035,.035,.03,16),new T.MeshBasicMaterial({color:0x17130a}),3.25);noz.rotation.x=Math.PI/2;noz.position.z=.17;
 const cp=new T.LatheGeometry([[0,1.1],[.44,1.1],[.485,1.07],[.5,1.02],[.5,.03],[.48,0],[.42,0]].map(p=>new T.Vector2(...p)).reverse(),64);
 add(cp,chrome,0,cap);cap.add(around(bead,studs,6,22,.492,.13,.165,.65));cap.position.y=3.01;g.add(cap);
 g.userData={cap};return g};
