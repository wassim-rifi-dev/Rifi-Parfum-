import * as T from "three";
import { tr } from "../lib/i18n.js";
import { state } from "../state.js";

export const labelTex=f=>{const c=document.createElement("canvas");c.width=768;c.height=900;const x=c.getContext("2d");
 const g=x.createLinearGradient(0,0,768,900);g.addColorStop(0,"#d9cfb4");g.addColorStop(.5,"#f6efdc");g.addColorStop(1,"#cfc3a2");x.fillStyle=g;x.fillRect(0,0,768,900);
 x.strokeStyle="#6d5523";x.lineWidth=5;x.strokeRect(34,34,700,832);x.lineWidth=2;x.strokeRect(48,48,672,804);
 x.save();x.translate(384,300);x.scale(1.56,1.56);x.translate(-211,-152);x.fillStyle=x.strokeStyle="#64480f";
 x.fillRect(34,112,18,12);x.fillRect(38,124,10,8);x.lineWidth=3.5;x.beginPath();x.roundRect(18,132,50,76,10);x.stroke();x.globalAlpha=.45;x.fillRect(24,176,38,26);x.globalAlpha=1;
 for(const [a,b,c] of [[66,110,5],[82,98,4.5],[100,88,4],[120,80,3.5],[141,75,3]]){x.beginPath();x.arc(a,b,c,0,7);x.fill()}
 x.lineWidth=3.5;x.stroke(new Path2D("M150 74C210 60 250 120 300 96C340 78 360 40 400 50"));x.lineWidth=1.5;x.stroke(new Path2D("M150 82C220 74 260 136 320 110C352 96 370 70 404 70"));
 x.fill(new Path2D(document.getElementById("lgParf").getAttribute("d")));x.fillStyle="#17130a";const rp=new Path2D(document.getElementById("lgRifi").getAttribute("d"));x.fill(rp);x.strokeStyle="#17130a";x.lineWidth=1.8;x.stroke(rp);x.restore();
 x.fillStyle="#17130a";x.textAlign="center";
 x.fillRect(264,570,240,3);const ar=state.lang==="ar",nm=tr(f.n);let z=ar?92:74;do{x.font=ar?`700 ${z}px "Aref Ruqaa",serif`:z+"px Marcellus,serif";z-=2}while(x.measureText(nm).width>600);x.fillText(nm,384,700);
 x.font=ar?'500 42px "Reem Kufi",sans-serif':"42px Marcellus,serif";x.fillText(tr("Eau de parfum"),384,790);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
