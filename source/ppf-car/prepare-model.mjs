// Turns the Khronos "Car Concept" model into the small one the PPF page loads.
// Drops the logos, textures and hidden parts, joins what is left by material, and bakes soft shadows into the model.
// Usage (needs the packages in README.md): node prepare-model.mjs CarConcept.glb output-folder model|shadow
// The two halves can run at the same time.
import {NodeIO,Document} from "@gltf-transform/core";
import {ALL_EXTENSIONS,EXTMeshoptCompression,KHRMeshQuantization} from "@gltf-transform/extensions";
import {quantize,reorder} from "@gltf-transform/functions";
import {MeshoptEncoder,MeshoptDecoder,MeshoptSimplifier} from "meshoptimizer";
import * as THREE from "three";
import {MeshBVH} from "three-mesh-bvh";
import sharp from "sharp";
const [,,src,out,part]=process.argv;
await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready,MeshoptSimplifier.ready]);
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({"meshopt.encoder":MeshoptEncoder,"meshopt.decoder":MeshoptDecoder});
const doc=await io.read(src);

const SKIP=/License|Floormats|Pedal|SteeringEmblem|InteriorDoor.0[2-6]|WipersBase|HoodUnder|HoodInterior|InteriorMid|InteriorDashSides/;
const groups={};                                // name -> {pos,nor,s,idx}
const add=(g,pos,nor,s,idx)=>{const G=groups[g]??={pos:[],nor:[],s:[],idx:[]},o=G.pos.length/3;for(const v of pos)G.pos.push(v);for(const v of nor)G.nor.push(v);for(const v of s)G.s.push(v);for(const v of idx)G.idx.push(v+o)};

// When each piece gets film, saved in the green part of its color. car.js turns this into a distance.
const NONE=0,FRONT=80,REST=160,MIRROR=240,filmAt=name=>/Mirror/.test(name)?MIRROR:/BodyHood/.test(name)?FRONT:REST;
const groupOf=(name,mat)=>{
  if(/^Paint 1/.test(mat))return "paint";
  if(/^Paint 2/.test(mat))return "black";
  if(/^Glass/.test(mat))return "glass";
  if(/^Headlight/.test(mat))return "headlight";
  if(/^Brakelight/.test(mat))return "taillight";
  if(/^Rim2|^Mirror|^Hardware/.test(mat))return "metal";
  if(/^Rim1/.test(mat))return "rim";
  if(/^Tire/.test(mat))return "tire";
  if(/^Disc/.test(mat))return "disc";
  if(/^Brake$/.test(mat))return "caliper";
  if(/^Interior 3/.test(mat)||/Seats/.test(name))return "seat";
  return "dark";
};
const KEEP={rim:.42,metal:.5,caliper:.1,seat:.25,dark:.25};
// the original has its front wheels turned 30 degrees, far enough to poke out of the fenders
const straighten=new THREE.Matrix4().makeRotationY(25*Math.PI/180);

for(const n of doc.getRoot().listNodes()){
  const m=n.getMesh();if(!m||SKIP.test(n.getName()))continue;
  let wheel=n;while(wheel&&!/^WheelFront[LR]$/.test(wheel.getName()))wheel=wheel.getParentNode();
  const W=new THREE.Matrix4().fromArray(n.getWorldMatrix());
  if(wheel){const c=new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().fromArray(wheel.getWorldMatrix()));W.premultiply(new THREE.Matrix4().makeTranslation(-c.x,-c.y,-c.z)).premultiply(straighten).premultiply(new THREE.Matrix4().makeTranslation(c.x,c.y,c.z))}
  const NM=new THREE.Matrix3().getNormalMatrix(W),flip=W.determinant()<0,name=n.getName();
  for(const p of m.listPrimitives()){
    const g=groupOf(name,p.getMaterial()?.getName()||""),P=p.getAttribute("POSITION"),Q=p.getAttribute("NORMAL"),N=P.getCount(),v=new THREE.Vector3,pos=new Float32Array(N*3),nor=new Float32Array(N*3);
    for(let i=0;i<N;i++){v.fromArray(P.getElement(i,[])).applyMatrix4(W).toArray(pos,i*3);v.fromArray(Q.getElement(i,[])).applyMatrix3(NM).normalize().toArray(nor,i*3)}
    let idx=Uint32Array.from(p.getIndices().getArray());if(flip)for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+1]]=[idx[i+1],idx[i]];
    const keep=/Wipers$/.test(name)?.3:/PanelsColor2/.test(name)?.3:KEEP[g];
    if(keep){const r=MeshoptSimplifier.simplifyWithAttributes(idx,pos,3,nor,3,[.4,.4,.4],null,Math.floor(idx.length*keep/3)*3,/Wipers/.test(name)?.004:.012);idx=r[0]}
    // drop points nothing uses any more
    const map=new Int32Array(N).fill(-1),cp=[],cn=[],cs=[];let k=0;
    // the pillar mesh also holds the piece of fender behind the wheel
    for(let i=0;i<idx.length;i++){const o=idx[i];if(map[o]<0){map[o]=k++;const x=pos[o*3],y=pos[o*3+1],z=pos[o*3+2];cp.push(x,y,z);cn.push(nor[o*3],nor[o*3+1],nor[o*3+2]);
      cs.push(g=="paint"||(g=="black"&&/Roof|Topgrill|MirrorColor2/.test(name))?filmAt(name):NONE)}idx[i]=map[o]}
    if(name=="BodyPillars"){ // find the fender pieces by walking connected triangles
      const key=new Map,w=cs.map((_,i)=>{const q=[0,1,2].map(j=>Math.round(cp[i*3+j]*2000)).join();if(!key.has(q))key.set(q,i);return key.get(q)});
      const u=w.slice(),f=x=>{while(u[x]!=x)x=u[x]=u[u[x]];return x};
      for(let i=0;i<idx.length;i+=3){const a=f(w[idx[i]]);u[f(w[idx[i+1]])]=a;u[f(w[idx[i+2]])]=f(a)}
      const low=new Map;cs.forEach((_,i)=>{const r=f(w[i]);low.set(r,Math.min(low.get(r)??9,cp[i*3+1]))});
      cs.forEach((_,i)=>{if(low.get(f(w[i]))<.5)cs[i]=FRONT});
    }
    add(g,cp,cn,cs,idx);
  }
}

// ---------- soft shadows: how much open sky each point sees ----------
const all={pos:[],idx:[]};
for(const [g,G] of Object.entries(groups)){if(g=="glass")continue;const o=all.pos.length/3;for(const v of G.pos)all.pos.push(v);for(const v of G.idx)all.idx.push(v+o)}
const geo=new THREE.BufferGeometry;geo.setAttribute("position",new THREE.BufferAttribute(new Float32Array(all.pos),3));geo.setIndex(all.idx);
const bvh=new MeshBVH(geo),ray=new THREE.Ray;
const spread=n=>[...Array(n)].map((_,i)=>{const u=(i+.5)/n,a=i*2.399963;return [Math.sqrt(u)*Math.cos(a),Math.sqrt(u)*Math.sin(a),Math.sqrt(1-u)]}),SETS={64:spread(64),256:spread(256)};
const T=new THREE.Vector3,B=new THREE.Vector3,N=new THREE.Vector3;
const sky=(x,y,z,nx,ny,nz,far,floor,rays=64)=>{
  N.set(nx,ny,nz);T.set(Math.abs(nx)>.8?0:1,0,Math.abs(nx)>.8?1:0).cross(N).normalize();B.crossVectors(N,T);let open=0;
  for(const [a,b,c] of SETS[rays]){ray.origin.set(x+nx*.004,y+ny*.004,z+nz*.004);ray.direction.set(0,0,0).addScaledVector(T,a).addScaledVector(B,b).addScaledVector(N,c);
    const h=bvh.raycastFirst(ray,THREE.DoubleSide,0,far);if(h){open+=.0;continue}
    if(floor&&ray.direction.y<0){const d=-ray.origin.y/ray.direction.y;open+=Math.min(.75,.15+d*.45);continue}open++}
  return open/rays};
if(part=="model")for(const G of Object.values(groups)){const n=G.pos.length/3;G.ao=new Uint8Array(n*4);
  for(let i=0;i<n;i++){const a=sky(...G.pos.slice(i*3,i*3+3),...G.nor.slice(i*3,i*3+3),1.4,true);G.ao.set([a*255,G.s[i],0,255],i*4)}}

// the shadow on the floor
if(part=="shadow"){
const SW=140,SH=200,WX=5.6,WZ=8,ZC=.24,img=Buffer.alloc(SW*SH);
for(let j=0;j<SH;j++)for(let i=0;i<SW;i++){const x=((i+.5)/SW-.5)*WX,z=((j+.5)/SH-.5)*WZ+ZC;
  const edge=Math.min(1,Math.max(0,(1-Math.hypot((x)/(WX/2),(z-ZC)/(WZ/2)))*2.6)),dark=1-sky(x,0,z,0,1,0,6,false,256);
  img[j*SW+i]=255*Math.max(0,dark-.04)*edge*edge*(3-2*edge)}
await sharp(img,{raw:{width:SW,height:SH,channels:1}}).resize(420,600,{kernel:"cubic"}).blur(2.4).webp({quality:82}).toFile(out+"/shadow.webp");process.exit()}

// ---------- write ----------
const d=new Document,buf=d.createBuffer(),scene=d.createScene();
for(const [g,G] of Object.entries(groups)){
  const p=d.createPrimitive().setMaterial(d.createMaterial(g)),A=(t,a,norm)=>d.createAccessor().setBuffer(buf).setType(t).setArray(a).setNormalized(!!norm);
  p.setAttribute("POSITION",A("VEC3",new Float32Array(G.pos))).setAttribute("NORMAL",A("VEC3",new Float32Array(G.nor))).setAttribute("COLOR_0",A("VEC4",G.ao,true)).setIndices(A("SCALAR",new Uint32Array(G.idx)));
  scene.addChild(d.createNode(g).setMesh(d.createMesh(g).addPrimitive(p)));
  console.log(g.padEnd(10),G.idx.length/3,"triangles",G.pos.length/3,"points");
}
d.createExtension(KHRMeshQuantization).setRequired(true);
await d.transform(reorder({encoder:MeshoptEncoder,target:"size"}),quantize({pattern:/^(POSITION|NORMAL)$/,quantizePosition:14,quantizeNormal:11,quantizationVolume:"scene"}));
d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.QUANTIZE});
const io2=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({"meshopt.encoder":MeshoptEncoder});
await io2.write(out+"/car.glb",d);
