import * as T from "three";
import { DARK } from "./constants.js";

/* bassin : vraie réflexion de la scène, avec des rides */
export const water=(st,w,d,z)=>{const rt=new T.WebGLRenderTarget(512,512,{type:T.HalfFloatType,samples:2}),v=new T.PerspectiveCamera(),mat=new T.Matrix4(),pl=new T.Plane(),q=new T.Vector4(),cp=new T.Vector4();
 const u={tex:{value:rt.texture},mat:{value:mat},time:{value:0},amp:{value:0},fade:{value:new T.Color(DARK)}};
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.ShaderMaterial({uniforms:u,
  vertexShader:"uniform mat4 mat;varying vec4 vU;varying vec3 vW;void main(){vec4 p=modelMatrix*vec4(position,1.);vW=p.xyz;vU=mat*p;gl_Position=projectionMatrix*viewMatrix*p;}",
  fragmentShader:`uniform sampler2D tex;uniform float time,amp;uniform vec3 fade;varying vec4 vU;varying vec3 vW;
   void main(){vec2 p=vW.xz;float r=length(p),k=exp(-r*.32)*amp;
    vec2 n=vec2(sin(p.x*3.1+p.y*5.+time*.9)+.6*sin(p.x*7.3-p.y*3.7-time*1.3),sin(p.y*6.7+time*1.1)+.6*sin(p.x*5.1+p.y*9.-time*.8))*.0018;
    n+=normalize(p+.0001)*sin(r*6.-time*7.)*k*.022;
    vec3 V=normalize(cameraPosition-vW);float f=.38+.55*pow(1.-max(V.y,0.),3.);
    vec3 c=texture2D(tex,vU.xy/vU.w+n).rgb*f+fade*.35;
    c+=vec3(.83,.69,.42)*pow(max(0.,sin(r*6.-time*7.)),6.)*k*.16;
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));
 m.rotation.x=-Math.PI/2;m.position.z=z;st.sc.add(m);
 return{u,size(a,b){rt.setSize(Math.max(64,a*.5|0),Math.max(64,b*.5|0))},draw(){const c=st.cam;c.updateMatrixWorld();
  v.position.set(c.position.x,-c.position.y,c.position.z);v.up.set(0,-1,0);const t=st.look;v.lookAt(t.x,-t.y,t.z);v.updateMatrixWorld();
  v.projectionMatrix.copy(c.projectionMatrix);const e=v.projectionMatrix.elements;e[8]*=-1;
  mat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
  pl.set(new T.Vector3(0,1,0),0).applyMatrix4(v.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);
  q.set((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(q));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;
  v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
  m.visible=false;st.ren.setRenderTarget(rt);st.ren.clear();st.ren.render(st.sc,v);st.ren.setRenderTarget(null);m.visible=true}}};
