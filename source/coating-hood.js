// The half coated hood at the top of ceramic-coating-marketing.html: the words, the buttons and the script that starts the water.
// Styles: 9-coating-hood.css. The water itself: website/assets/coating/water.js. The photos and how they were prepared: coating-photo/README.md
// It starts as a picture. Without WebGL, or with reduced motion or data saving on, the buttons swap between two pictures.
const WET="A silver car hood with water on it. On the bare half the water lies in flat, ragged patches. On the coated half it stands in round beads.",
 DRY="The same hood after a blower. The bare half is still wet. The coated half is almost clear.";
const NOTES=[
 ["Bare paint","Water spreads out and holds on. Blow it off and a lot of it stays."],
 ["Coated","Water stands up in beads. They join, run off and leave less to dry."],
 ["On your page","Film your own. Tape off half a hood, coat one side, then hose both."]];
const hood=`<figure class="cc-hood">
        <div class="cc-hood__stage">
          <picture><source media="(max-width: 680px)" srcset="assets/coating/wet-phone.webp" width="1000" height="1250"><img src="assets/coating/wet.webp" alt="${WET}" width="1840" height="1380" fetchpriority="high"></picture>
          <span class="cc-hood__tag cc-hood__tag--bare" aria-hidden="true">Bare paint</span><span class="cc-hood__tag cc-hood__tag--coated" aria-hidden="true">Coated</span>
        </div>
        <div class="cc-hood__tools" role="group" aria-label="Try it on the hood"><button type="button" aria-pressed="true">Hose it</button><button type="button" aria-pressed="false">Blow it dry</button></div>
        <p class="cc-hood__hint">Then <span class="cc-hood__mouse">move over</span><span class="cc-hood__touch">drag across</span> the paint yourself.</p>
        <p class="vh" aria-live="polite"></p>
        <figcaption>
          <dl>${NOTES.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>
          <p class="ds-src">An example, not a product test. The water comes from real photos of two hoods, and we made it move. A coated car still needs drying, or hard water can leave spots.</p>
        </figcaption>
      </figure>`;
const hoodJs=`<script>(()=>{const A=${JSON.stringify([WET,DRY])},P=["wet","dried"],T=["hose","wind"],f=document.querySelector(".cc-hood"),s=f.querySelector(".cc-hood__stage"),b=[...f.querySelectorAll("button")],say=f.querySelector("[aria-live]"),img=s.querySelector("img"),src=s.querySelector("source");
let w,at=0,touched=false,run=0;
const mark=i=>{at=i;b.forEach((x,j)=>x.setAttribute("aria-pressed",i==j))};
const still=i=>{src.srcset="assets/coating/"+P[i]+"-phone.webp";img.src="assets/coating/"+P[i]+".webp"};
b.forEach((x,i)=>x.addEventListener("click",()=>{touched=true;run++;mark(i);img.alt=A[i];say.textContent=A[i];w?w.pass(T[i]):still(i)}));
if(matchMedia("(prefers-reduced-motion: reduce)").matches||(navigator.connection&&navigator.connection.saveData))return;
const load=async()=>{try{const i=at,m=await import("./assets/coating/water.js"),c=await m.mount(matchMedia("(max-width: 680px)").matches);s.append(c.canvas);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));w=c;
c.canvas.addEventListener("webglcontextlost",()=>{w=null;for(const x of[s,f])x.classList.remove("is-live");c.canvas.remove();still(at)});
for(const x of[s,f])x.classList.add("is-live");if(at)w.pass(T[at]);
const go=(e,held)=>{if(!w)return;if(!touched){touched=true;run++;mark(1)}w.point(T[at],e.clientX,e.clientY,held)};let down=false;
s.addEventListener("pointermove",e=>{if(e.pointerType=="mouse"||down)go(e,down)});
s.addEventListener("pointerdown",e=>{if(e.button)return;down=true;go(e,true)});
for(const n of["pointerup","pointercancel","pointerleave"])s.addEventListener(n,()=>{down=false;w&&w.rest()});
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();const mine=run;setTimeout(()=>{if(touched||!w||run!=mine)return;mark(1);w.pass("wind",()=>setTimeout(()=>{if(touched||!w||run!=mine)return;mark(0);w.pass("hose")},1500))},1000)},{threshold:.55}).observe(s)}catch(e){console.info("The water effect could not start, so the picture stays.",e.message)}};
const soon=()=>new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();(window.requestIdleCallback||setTimeout)(load)}},{rootMargin:"200px"}).observe(s);
document.readyState=="complete"?soon():addEventListener("load",soon)})()</script>`;
module.exports={hood,hoodJs};
