// The car at the top of ppf-marketing.html, and the film that goes on it.
// Built into website/assets/car/car.js. See README.md in this folder.
import {WebGLRenderer,Scene,PerspectiveCamera,Mesh,Group,PlaneGeometry,SphereGeometry,MeshBasicMaterial,MeshStandardMaterial,MeshPhysicalMaterial,PMREMGenerator,Color,Vector3,TextureLoader,ShaderMaterial,BufferAttribute,ACESFilmicToneMapping,DoubleSide,BackSide,MathUtils} from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";

// Where the film stops for each package, in metres from the nose, and where the camera stands to show it
const VIEWS=[
  {film:.56,curve:.24,turn:35,tilt:13,far:7.3,look:[.1,.42,.42]},
  {film:1.66,curve:0,turn:42,tilt:15,far:7.8,look:[.05,.42,.24]},
  {film:4.95,curve:0,turn:54,tilt:12,far:8.1,look:[0,.42,.08]}];

const studio=(photo,spin)=>{ // what the paint reflects: a real photo studio, with a few long tube lights like a detail bay
  const s=new Scene,room=new Mesh(new SphereGeometry(30,64,32),new ShaderMaterial({side:BackSide,uniforms:{photo:{value:photo}},
    vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:"uniform sampler2D photo;varying vec2 at;void main(){vec3 c=pow(texture2D(photo,at).rgb,vec3(2.2));gl_FragColor=vec4(c*.35*mix(2.,16.,smoothstep(.8,1.,min(c.r,c.b)))*mix(.55,1.,smoothstep(.62,.45,at.y)),1.);}"}));
  room.rotation.y=spin;s.add(room);
  const tube=(w,h,p,k,at)=>{const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({color:new Color(k,k*.99,k*.97),side:DoubleSide}));m.position.set(...p);m.lookAt(...at);s.add(m)};
  for(const x of [-3.2,-1.7,-.2,1.3,2.8])tube(.06,9,[x,4.6,.6],230,[x,0,.6]);
  tube(9,.25,[8,2.3,-7.5],40,[0,.6,0]);   // the bright line along the doors
  tube(7,.9,[-1,2.4,9],10,[0,.4,0]);
  return s};

// Shared shader pieces: baked soft shadows, and a little sparkle in the paint
// Each finish needs its own key, or three.js reuses one finish's shader for another and the glass disappears
let kinds=0;
const shade=(m,flakes)=>{const key="finish"+kinds++;m.customProgramCacheKey=()=>key;m.vertexColors=true;const was=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{was?.call(m,s,r);
  // the reflection in the floor is faint, and fades out the further down it goes
  s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying float vDeep;").replace("#include <project_vertex>","#include <project_vertex>\nvDeep=-(modelMatrix*vec4(transformed,1.)).y;");
  s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying float vDeep;").replace("#include <dithering_fragment>","#include <dithering_fragment>\nif(vDeep>0.)gl_FragColor*=.13*(1.-smoothstep(0.,.62,vDeep));");
  s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>","").replace("#include <aomap_fragment>",`{float ao=vColor.r;
    reflectedLight.indirectDiffuse*=ao;float sp=smoothstep(.05,.75,ao);reflectedLight.indirectSpecular*=mix(.12,1.,sp);
    #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=mix(.1,1.,sp);
    #endif
  }`);
  if(flakes){s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vAt;").replace("#include <begin_vertex>","#include <begin_vertex>\nvAt=position;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vAt;\nvec3 hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}")
     .replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>\nnormal=normalize(normal+(hash3(floor(vAt*650.))-.5)*.08);")}
  };return m};

const film=u=>shade(Object.assign(new MeshPhysicalMaterial({color:0xFF6200,metalness:.85,roughness:.46,clearcoat:1,clearcoatRoughness:.015,side:DoubleSide}),{onBeforeCompile(s){
  Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
    attribute float _s;varying float vS;varying vec3 vP;uniform float uFront,uCurve,uLift;`)
   .replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    vS=_s-uCurve*position.x*position.x;vP=position;
    float w=.5,t=clamp((vS-uFront+w)/w,0.,1.2);
    vec3 outward=objectNormal;
    objectNormal=normalize(objectNormal+vec3(0.,0.,3.*uLift*t*t/w));`)
   .replace("#include <begin_vertex>","vec3 transformed=position+outward*(.0007+uLift*t*t*t);");
  s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
    varying float vS;varying vec3 vP;uniform float uFront,uLift;
    float wob(vec3 p){return sin(p.x*17.+sin(p.z*13.)*2.)*sin(p.z*21.+p.y*15.+sin(p.x*9.)*2.);}`)
   .replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nif(vS>uFront)discard;\nfloat rim=uFront-vS;")
   .replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
    float wet=uLift*7.*smoothstep(1.1,.1,rim);
    vec3 bump=vec3(wob(vP),wob(vP.yzx+3.),0.)*wet*.17;normal=normalize(normal+bump);clearcoatNormal=normalize(clearcoatNormal+bump);`)
   .replace("#include <opaque_fragment>",`float line=smoothstep(.011,.004,rim),gleam=dot(clearcoatSpecularDirect+clearcoatSpecularIndirect,vec3(.33));
    diffuseColor.a=clamp(diffuseColor.a+gleam*.35,0.,1.);
    outgoingLight+=line*vec3(1.,.82,.68)*.75;diffuseColor.a=mix(diffuseColor.a,1.,line);
    #include <opaque_fragment>`);
}}),true);

// Where the wheels are, so the tires can have tread and ribs without any pictures
const tire=()=>{const m=shade(new MeshStandardMaterial({color:0x17181A,roughness:.72})),was=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{was(s,r);
  s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vW,vN;").replace("#include <begin_vertex>","#include <begin_vertex>\nvW=position;vN=normal;");
  s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
    varying vec3 vW,vN;
    float slot(float x,float w){float f=fwidth(x),d=abs(fract(x)-.5);return smoothstep(w-f,w+f,d)*(1.-smoothstep(.35,.9,f));}
    float rubber(){vec3 p=vec3(vW.x,vW.y-.384,vW.z-(vW.z>0.?1.485:-1.314));
      float r=length(p.yz),a=atan(p.y,p.z),side=smoothstep(.6,.85,abs(vN.x)),x=(abs(p.x)-.98)*12.;
      float tread=min(slot(x*1.5,.1),slot(a*11.46+sign(fract(x*.75)-.5)*x*.35,.07));
      float rib=min(slot(r*70.,.08),mix(1.,slot(a*38.2,.12),step(.355,r)));
      rib=mix(rib,1.,smoothstep(.008,.0,abs(r-.327)-.016));   // a smooth band in the middle of the sidewall
      return mix(tread,rib*.35+.65,side);}`)
   .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nfloat cutIn=rubber();diffuseColor.rgb*=mix(.25,1.,cutIn);roughnessFactor=mix(1.,roughnessFactor,cutIn);")
   .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    {vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(cutIn)*.004,hy=dFdy(cutIn)*.004;vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);
    normal=normalize(abs(det)*normal-sign(det)*(hx*r1+hy*r2));}`)};return m};
// A dark lens with a row of small LED lamps behind it
const headlight=()=>{const m=new MeshPhysicalMaterial({name:"lamp",color:0x0A0B0D,roughness:.3,clearcoat:1,clearcoatRoughness:.02});m.customProgramCacheKey=()=>"headlight";m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vW;").replace("#include <begin_vertex>","#include <begin_vertex>\nvW=position;");
  s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vW;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    {float x=abs(vW.x),n=(x-.5)/.052,y=(vW.y-(.628+(x-.5)*.19))/.0085,f=fwidth(n)+.03,d=abs(fract(n)-.5);
    float lamp=(1.-smoothstep(.36-f,.36+f,d))*exp(-y*y*.9)*smoothstep(.47,.52,x)*(1.-smoothstep(.775,.79,x));
    totalEmissiveRadiance+=vec3(.93,.97,1.)*(lamp*(1.4+4.*exp(-d*d*40.))+.05);}`)};return m};

const FINISH={
  paint:()=>shade(new MeshPhysicalMaterial({color:0x24282F,metalness:.92,roughness:.36,clearcoat:1,clearcoatRoughness:.02}),true),
  black:()=>shade(new MeshPhysicalMaterial({color:0x0B0C0E,metalness:.2,roughness:.45,clearcoat:.6,clearcoatRoughness:.05})),
  glass:()=>shade(new MeshPhysicalMaterial({color:0x020303,metalness:0,roughness:.01,transparent:true,opacity:.94})),
  headlight,
  taillight:()=>new MeshBasicMaterial({name:"lamp",color:new Color(.8,.004,.012)}),
  metal:()=>shade(new MeshStandardMaterial({color:0x6C7177,metalness:1,roughness:.3})),
  rim:()=>shade(new MeshPhysicalMaterial({color:0x1B1D21,metalness:.8,roughness:.34,clearcoat:1,clearcoatRoughness:.08})),
  tire,
  disc:()=>shade(new MeshStandardMaterial({color:0x8D9196,metalness:1,roughness:.42})),
  caliper:()=>shade(new MeshPhysicalMaterial({color:0x5B6066,metalness:.7,roughness:.4,clearcoat:.6})),
  seat:()=>shade(new MeshStandardMaterial({color:0x1A1C1F,roughness:.7})),
  dark:()=>shade(new MeshStandardMaterial({color:0x101114,roughness:.75,side:DoubleSide}))};

const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

export async function mount(stage,{cover=1,base="assets/car/",still=false}={}){
  const canvas=document.createElement("canvas"),r=new WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:"high-performance"});
  r.toneMapping=ACESFilmicToneMapping;r.toneMappingExposure=1.12;
  const scene=new Scene,cam=new PerspectiveCamera(22,1.5,.5,60);
  const [car,shadow,photo]=await Promise.all([new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(base+"car.glb"),new TextureLoader().loadAsync(base+"shadow.webp"),new TextureLoader().loadAsync(base+"studio.webp")]);
  const pm=new PMREMGenerator(r);scene.environment=pm.fromScene(studio(photo,4.4),0,.1,100,{size:512}).texture;pm.dispose();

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
  // the polished floor: the car again, upside down and very faint
  const twin=new Group;twin.scale.y=-1;for(const o of [...scene.children]){if(o.material==inside||o.material.name=="lamp")continue;const m=new Mesh(o.geometry,o.material);m.frustumCulled=false;m.renderOrder=o.renderOrder-20;twin.add(m)}scene.add(twin);
  const floor=new Mesh(new PlaneGeometry(5.6,8),new MeshBasicMaterial({color:0x14171B,alphaMap:shadow,transparent:true,opacity:.8,depthWrite:false,toneMapped:false}));
  floor.rotation.set(-Math.PI/2,0,0);floor.scale.y=-1;floor.material.side=DoubleSide;floor.position.set(0,.002,.24);floor.renderOrder=-9;scene.add(floor);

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
