import * as T from "three";
import { goldM } from "./materials.js";

export const archPath=(w,y)=>{const p=[];p.push(new T.Vector3(-w,0,0));p.push(new T.Vector3(-w,y*.5,0));for(let i=0;i<=28;i++){const a=Math.PI-i/28*Math.PI;p.push(new T.Vector3(Math.cos(a)*w,y+Math.sin(a)*w,0))}p.push(new T.Vector3(w,y*.5,0),new T.Vector3(w,0,0));return new T.CatmullRomCurve3(p,false,"centripetal")};
export const trim=(w,y,r,z)=>{const m=new T.Mesh(new T.TubeGeometry(archPath(w,y),110,r,10),goldM);m.position.z=z;return m};
export const cut=(s,w,y)=>{s.moveTo(-w,0);s.lineTo(-w,y);s.absarc(0,y,w,Math.PI,0,true);s.lineTo(w,0);s.lineTo(-w,0);return s};
