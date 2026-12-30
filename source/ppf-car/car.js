// The car at the top of ppf-marketing.html, and the film that goes on it.
// Built into website/assets/car/car.js. See README.md in this folder.
import {WebGLRenderer,Scene,PerspectiveCamera,Mesh,PlaneGeometry,SphereGeometry,MeshBasicMaterial,MeshStandardMaterial,MeshPhysicalMaterial,PMREMGenerator,Color,Vector3,TextureLoader,BufferAttribute,NeutralToneMapping,DoubleSide,BackSide,MathUtils} from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";

// Where the film stops for each package, in metres from the nose, and where the camera stands to show it
const VIEWS=[
  {film:.56,curve:.24,turn:35,tilt:13,far:7.3,look:[.1,.42,.42]},
  {film:1.66,curve:0,turn:42,tilt:15,far:7.8,look:[.05,.42,.24]},
  {film:4.95,curve:0,turn:54,tilt:12,far:8.1,look:[0,.42,.08]}];

const studio=()=>{ // what the paint reflects: a detail bay with long tube lights on the ceiling
  const s=new Scene,lit=k=>new MeshBasicMaterial({color:new Color(k,k*.99,k*.97),side:DoubleSide});
  const box=(w,h,p,k,at=[0,.4,0])=>{const m=new Mesh(new PlaneGeometry(w,h),lit(k));m.position.set(...p);m.lookAt(...at);s.add(m)};
  s.add(new Mesh(new SphereGeometry(30,32,16),new MeshBasicMaterial({color:new Color(.1,.105,.115),side:BackSide})));
  const floor=new Mesh(new PlaneGeometry(60,60),new MeshBasicMaterial({color:new Color(.42,.43,.44)}));floor.rotation.x=-Math.PI/2;floor.position.y=-.6;s.add(floor);
  for(const x of [-6.4,-4.1,-1.8,.5,2.8,5.1])box(x==-4.1?.9:.24,14,[x,4.4,.5],22,[x,0,.5]);
  for(const z of [-4.2,-5.7])box(15,.4,[-2,4.4,z],8,[-2,0,z+.01]);   // these two are for the windshield and side glass
  box(14,.5,[1,2.1,11],7);
  box(.7,6,[10,3,4],11);
  box(9,1.4,[-10,2.6,-1],3);
  box(12,.5,[11,1.7,-4],6);
  box(8,1,[1,3,-11],5);
  return s};

// Shared shader pieces: baked soft shadows, and a little sparkle in the paint
// Each finish needs its own key, or three.js reuses one finish's shader for another and the glass disappears
let kinds=0;
const shade=(m,flakes)=>{const key="finish"+kinds++;m.customProgramCacheKey=()=>key;m.vertexColors=true;const was=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{was?.call(m,s,r);
  s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>","").replace("#include <aomap_fragment>",`{float ao=vColor.r;
    reflectedLight.indirectDiffuse*=ao;float sp=smoothstep(.05,.75,ao);reflectedLight.indirectSpecular*=mix(.12,1.,sp);
    #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=mix(.1,1.,sp);
    #endif
  }`);
  if(flakes){s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vAt;").replace("#include <begin_vertex>","#include <begin_vertex>\nvAt=position;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vAt;\nvec3 hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}")
     .replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>\nnormal=normalize(normal+(hash3(floor(vAt*420.))-.5)*.13);")}
  };return m};

const film=u=>shade(Object.assign(new MeshPhysicalMaterial({color:0xFF7A12,metalness:0,roughness:.6,specularIntensity:.05,clearcoat:.8,clearcoatRoughness:.012,transparent:true,opacity:.9,side:DoubleSide}),{onBeforeCompile(s){
  Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
    attribute float _s;varying float vS;varying vec3 vP;uniform float uFront,uCurve,uLift;`)
   .replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    vS=_s-uCurve*position.x*position.x;vP=position;
    float w=.5,t=clamp((vS-uFront+w)/w,0.,1.2);
    vec3 outward=objectNormal;
    objectNormal=normalize(objectNormal+vec3(0.,0.,3.*uLift*t*t/w));`)
   .replace("#include <begin_vertex>","vec3 transformed=position+outward*(.0022+uLift*t*t*t);");
  s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
    varying float vS;varying vec3 vP;uniform float uFront,uLift;
    float wob(vec3 p){return sin(p.x*17.+sin(p.z*13.)*2.)*sin(p.z*21.+p.y*15.+sin(p.x*9.)*2.);}`)
   .replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nif(vS>uFront)discard;\nfloat rim=uFront-vS;")
   .replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
    float wet=uLift*7.*smoothstep(1.1,.1,rim);
    vec3 bump=vec3(wob(vP),wob(vP.yzx+3.),0.)*wet*.35;normal=normalize(normal+bump);clearcoatNormal=normalize(clearcoatNormal+bump);`)
   .replace("#include <opaque_fragment>",`float line=smoothstep(.011,.004,rim),gleam=dot(clearcoatSpecularDirect+clearcoatSpecularIndirect,vec3(.33));
    diffuseColor.a=clamp(diffuseColor.a+gleam*.35,0.,1.);
    outgoingLight+=line*vec3(1.,.82,.68)*.75;diffuseColor.a=mix(diffuseColor.a,1.,line);
    #include <opaque_fragment>`);
}}),false);

const FINISH={
  paint:()=>shade(new MeshPhysicalMaterial({color:0x2C3138,metalness:.9,roughness:.4,clearcoat:1,clearcoatRoughness:.03}),true),
  black:()=>shade(new MeshPhysicalMaterial({color:0x0B0C0E,metalness:.2,roughness:.35,clearcoat:1,clearcoatRoughness:.05})),
  glass:()=>shade(new MeshPhysicalMaterial({color:0x040506,metalness:0,roughness:.02,transparent:true,opacity:.88})),
  headlight:()=>new MeshBasicMaterial({color:new Color(3,3,3)}),
  taillight:()=>new MeshBasicMaterial({color:new Color(1.6,.12,.05)}),
  metal:()=>shade(new MeshStandardMaterial({color:0xC9CDD1,metalness:1,roughness:.16})),
  rim:()=>shade(new MeshPhysicalMaterial({color:0x15171A,metalness:.6,roughness:.3,clearcoat:1,clearcoatRoughness:.08})),
  tire:()=>shade(new MeshStandardMaterial({color:0x15161A,roughness:.8})),
  disc:()=>shade(new MeshStandardMaterial({color:0x8D9196,metalness:1,roughness:.42})),
  caliper:()=>shade(new MeshPhysicalMaterial({color:0xE8641C,roughness:.35,clearcoat:1})),
  seat:()=>shade(new MeshStandardMaterial({color:0x3A3F45,roughness:.7})),
  dark:()=>shade(new MeshStandardMaterial({color:0x101114,roughness:.75,side:DoubleSide}))};

const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

export async function mount(stage,{cover=1,base="assets/car/",still=false}={}){
  const canvas=document.createElement("canvas"),r=new WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:"high-performance"});
  r.toneMapping=NeutralToneMapping;r.toneMappingExposure=1;
  const scene=new Scene,cam=new PerspectiveCamera(22,1.5,.5,60);
  const [car,shadow]=await Promise.all([new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(base+"car.glb"),new TextureLoader().loadAsync(base+"shadow.webp")]);
  const pm=new PMREMGenerator(r);scene.environment=pm.fromScene(studio(),0,.1,100,{size:512}).texture;pm.dispose();

  const u={uFront:{value:0},uCurve:{value:0},uLift:{value:0}},skin=film(u),inside=new MeshBasicMaterial({color:0x0A0B0D,side:BackSide}),parts=[];   // inside: the dark back of each panel
  car.scene.updateMatrixWorld(true);car.scene.traverse(o=>o.isMesh&&parts.push(o));
  for(const o of parts){
    // back to plain metres, so the film can lift by a real distance
    const g=o.geometry,p=g.attributes.position,q=g.attributes.normal,a=new Float32Array(p.count*3),b=new Float32Array(p.count*3),v=new Vector3;
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).toArray(a,i*3);v.fromBufferAttribute(q,i).normalize().toArray(b,i*3)}
    g.setAttribute("position",new BufferAttribute(a,3));g.setAttribute("normal",new BufferAttribute(b,3));g.computeBoundingSphere();
    // How far along the car, in metres, the film travels before it reaches each point. The bumper, hood and fenders
    // come first, then everything behind them. The mirrors go on with the bumper.
    const c=g.attributes.color,s=new Float32Array(p.count);for(let i=0;i<p.count;i++){const k=Math.round(c.getY(i)*3.19),z=a[i*3+2];s[i]=k==1?2.42-z:k==2?2.76-z:k==3?.8-z:99}
    g.setAttribute("_s",new BufferAttribute(s,1));
    const name=o.material.name,m=new Mesh(g,FINISH[name]());if(name=="glass")m.renderOrder=3;scene.add(m);
    if(name=="paint"||name=="black"){scene.add(new Mesh(g,inside));const f=new Mesh(g,skin);f.renderOrder=name=="paint"?2:1;f.frustumCulled=false;scene.add(f)}
  }
  const floor=new Mesh(new PlaneGeometry(5.6,8),new MeshBasicMaterial({color:0x14171B,alphaMap:shadow,transparent:true,opacity:.8,depthWrite:false,toneMapped:false}));
  floor.rotation.set(-Math.PI/2,0,0);floor.scale.y=-1;floor.material.side=DoubleSide;floor.position.set(0,.002,.24);scene.add(floor);

  // ---------- movement ----------
  const now={...VIEWS[cover],look:[...VIEWS[cover].look]};let from,to,t0=0,ms=0,turn=0,turnTo=0,light=0,lightTo=0,raf=0,seen=true,drag=null,ready=false;
  const place=()=>{const a=MathUtils.degToRad(now.turn+turn),e=MathUtils.degToRad(now.tilt),l=now.look;
    cam.position.set(l[0]+Math.sin(a)*Math.cos(e)*now.far,l[1]+Math.sin(e)*now.far,l[2]+Math.cos(a)*Math.cos(e)*now.far);cam.lookAt(...l);
    u.uFront.value=now.film;u.uCurve.value=now.curve;scene.environmentRotation.y=light;if(ready)r.render(scene,cam)};
  const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;r.setPixelRatio(w>560?2:Math.min(devicePixelRatio,2.5));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();place()};
  const step=t=>{raf=0;let busy=false;
    if(to){const k=Math.min(1,Math.max(0,(t-t0)/ms)),e=ease(k);for(const n of ["film","curve","turn","tilt","far"])now[n]=MathUtils.lerp(from[n],to[n],e);now.look=from.look.map((x,i)=>MathUtils.lerp(x,to.look[i],e));
      u.uLift.value=.085*Math.pow(Math.sin(Math.PI*Math.min(1,k*1.02)),.7)*(k<1?1:0);light=lightTo+Math.sin(Math.PI*e)*.9;if(k<1)busy=true;else{to=null;light=lightTo}}
    else if(Math.abs(lightTo-light)>.0015){light+=(lightTo-light)*.09;busy=true}
    if(Math.abs(turnTo-turn)>.02){turn+=(turnTo-turn)*.14;busy=true}
    place();if(busy)go()};
  const go=()=>{if(!raf&&seen)raf=requestAnimationFrame(step)};
  const set=(i,quick)=>{const v=VIEWS[i];if(quick){Object.assign(now,v,{look:[...v.look]});to=null;u.uLift.value=0;turn=turnTo=0;place();return}
    from={...now,look:[...now.look]};to=v;t0=performance.now();ms=900+Math.abs(v.film-now.film)*520;turnTo=0;go()};

  size();new ResizeObserver(size).observe(stage);
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)go()}).observe(stage);
  if(!still){
    stage.addEventListener("pointerdown",e=>{if(e.button)return;drag={x:e.clientX,at:turnTo};stage.setPointerCapture(e.pointerId);stage.classList.add("is-held")});
    stage.addEventListener("pointermove",e=>{if(drag){turnTo=drag.at-(e.clientX-drag.x)*.32;go()}else if(e.pointerType=="mouse"&&!to){const b=stage.getBoundingClientRect();lightTo=((e.clientX-b.left)/b.width-.5)*.9;go()}});
    const drop=()=>{drag=null;stage.classList.remove("is-held")};stage.addEventListener("pointerup",drop);stage.addEventListener("pointercancel",drop);
  }
  await r.compileAsync(scene,cam);ready=true;place();   // draw only once the shaders are ready, so the page never freezes
  return {canvas,set,nudge:d=>{turnTo+=d;go();return turnTo},turned:()=>turnTo,pose:(o,lift=0)=>{Object.assign(now,o);u.uLift.value=lift;place()},scene};
}
