import * as T from "three";
import { pick } from "../features/picker.js";
import { state } from "../state.js";

/* photos des flacons 3D pour l'étagère des offres */
export const shelfPhotos=(H,all,hold)=>{
 const shelf=document.getElementById("shelf");
 const S=new T.Scene();S.environment=H.sc.environment;{const l=new T.DirectionalLight(0xfff1d6,1.7);l.position.set(3,6,7);S.add(l)}
 const drawShelf=()=>{const shots=[1,2,4].map(i=>{const b=all[i],v=b.visible;b.visible=true;b.rotation.y=-.3;S.add(b);
  H.ren.setPixelRatio(1);H.ren.setSize(420,1080,false);const c=new T.PerspectiveCamera(16,420/1080,.1,60);c.position.set(0,2.7,15.6);c.lookAt(0,2.05,0);H.ren.render(S,c);
  hold.add(b);b.rotation.y=0;b.visible=v;return `<img alt="" src="${H.ren.domElement.toDataURL("image/png")}">`});
 shelf.innerHTML=shots.join("");pick(state.pack)};
 return drawShelf;
};
