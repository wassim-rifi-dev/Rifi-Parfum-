import * as T from "three";

export const liqTex=f=>{const c=document.createElement("canvas");c.width=8;c.height=256;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,256);
 g.addColorStop(0,f.k);g.addColorStop(.25,f.l);g.addColorStop(.7,f.l);g.addColorStop(1,f.k);x.fillStyle=g;x.fillRect(0,0,8,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
export const shadowTex=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),g=x.createRadialGradient(64,64,8,64,64,64);g.addColorStop(0,"rgba(0,0,0,.75)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
export const shadow=(w,y)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=y;return m};
/* étoile à huit branches du zellige, en relief sur la pierre */
export const zel=(()=>{const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");x.fillStyle="#777";x.fillRect(0,0,256,256);x.lineWidth=7;x.lineJoin="round";
 const star=(cx,cy,r,fill)=>{for(const a of [0,Math.PI/4]){x.save();x.translate(cx,cy);x.rotate(a);if(fill){x.fillStyle=fill;x.fillRect(-r,-r,2*r,2*r)}else{x.strokeStyle="#111";x.strokeRect(-r,-r,2*r,2*r)}x.restore()}};
 star(128,128,62);star(128,128,58,"#c4c4c4");star(128,128,30);for(const [a,b] of [[0,0],[256,0],[0,256],[256,256]]){star(a,b,62);star(a,b,58,"#a8a8a8")}
 x.strokeStyle="#111";for(const [a,b,d,e] of [[128,0,128,42],[128,214,128,256],[0,128,42,128],[214,128,256,128]]){x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.stroke()}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.9,.9);t.anisotropy=8;return t})();
export const paint=(f,w=256,h=256)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
export const rings=(a,b)=>paint(x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.strokeStyle=b;x.lineWidth=5;for(let r=10;r<128;r+=15){x.beginPath();x.ellipse(128+r*.05,128,r,r*.94,0,0,7);x.stroke()}});
export const grain=(a,b)=>paint(x=>{x.fillStyle=a;x.fillRect(0,0,256,256);x.strokeStyle=b;for(let i=0;i<30;i++){x.lineWidth=1+i%4;x.globalAlpha=.35+i%3*.2;x.beginPath();x.moveTo(i*9,0);x.bezierCurveTo(i*9+12,90,i*9-10,170,i*9+4,256);x.stroke()}});
export const citrus=(rind,flesh)=>paint(x=>{x.fillStyle=rind;x.fillRect(0,0,256,256);x.fillStyle="#fff6d2";x.beginPath();x.arc(128,128,114,0,7);x.fill();x.fillStyle=flesh;for(let i=0;i<9;i++){x.save();x.translate(128,128);x.rotate(i*Math.PI*2/9);x.beginPath();x.moveTo(0,-12);x.arc(0,0,102,-Math.PI/2-.29,-Math.PI/2+.29);x.closePath();x.fill();x.restore()}});
