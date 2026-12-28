import * as T from "three";
import { GOLD } from "./constants.js";
import { zel } from "./textures.js";

export const plaster=(col,k=.9)=>new T.MeshStandardMaterial({color:col,map:zel,bumpMap:zel,bumpScale:1.8,roughness:.62,metalness:.1,envMapIntensity:k});
export const goldM=new T.MeshStandardMaterial({color:GOLD,metalness:1,roughness:.24});
