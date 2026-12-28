import * as T from "three";

export const envFor=ren=>{const s=new T.Scene();s.background=new T.Color(0x0a1d18);
 const box=(x,y,z,w,h,d,c,k)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 box(-6,2,4,1.6,9,.1,0xffffff,9);box(6,1,5,.8,9,.1,0xfff0d0,8);box(5,3,-5,2.5,7,.1,0xffe2a8,5);box(-5,1,-6,2,7,.1,0xbfe8dc,4);box(0,8,1,6,.1,4,0xffffff,6);box(1.2,0,9,.5,6,.1,0xffffff,3);
 const p=new T.PMREMGenerator(ren),e=p.fromScene(s,.02).texture;p.dispose();return e};
