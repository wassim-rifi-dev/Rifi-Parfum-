import * as T from "three";

export const pyr=new T.ConeGeometry(.095,.075,4,1);pyr.rotateY(Math.PI/4);pyr.rotateX(Math.PI/2);
export const bead=new T.SphereGeometry(.047,14,10);
export const around=(geo,mat,rows,n,r,y0,dy,flat)=>{const m=new T.InstancedMesh(geo,mat,rows*n),o=new T.Object3D();let k=0;
 for(let a=0;a<rows;a++)for(let b=0;b<n;b++){const t=(b+(flat&&a%2?.5:0))/n*Math.PI*2;o.position.set(Math.sin(t)*r,y0+a*dy,Math.cos(t)*r);o.rotation.set(0,t,0);o.scale.set(1,1,flat||1);o.updateMatrix();m.setMatrixAt(k++,o.matrix)}
 return m};
export const profile=new T.LatheGeometry([[0,0],[.56,0],[.62,.05],[.63,.12],[.63,2.78],[.6,2.9],[.5,2.97],[.3,3]].map(p=>new T.Vector2(...p)),72);
