// Takes the three still pictures from the 3D car itself, so the picture and the car line up exactly
// Usage: node take-pictures.mjs path/to/website (uses the Chrome on this computer)
import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path';import sharp from 'sharp';
const W=process.argv[2];const T={'.js':'text/javascript','.webp':'image/webp','.glb':'model/gltf-binary'};
const s=http.createServer((q,r)=>{const u=q.url;if(u=='/t')return r.writeHead(200,{'Content-Type':'text/html'}).end(`<body style="margin:0"><div id=s style="width:1600px;height:900px"></div><script type=module>import {mount} from '/assets/car/car.js';window.c=await mount(s,{still:true})</script>`);fs.readFile(W+u,(e,d)=>e?r.writeHead(404).end():r.writeHead(200,{'Content-Type':T[path.extname(u)]}).end(d))}).listen(0);
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({deviceScaleFactor:2,viewport:{width:1600,height:900}});
await p.goto(`http://localhost:${s.address().port}/t`);await p.waitForFunction('window.c',{timeout:30000});
await Promise.all((await p.evaluate(()=>[0,1,2].map(i=>{c.set(i,1);return c.canvas.toDataURL()}))).flatMap((d,i)=>{const n=['partial','front','full'][i],B=Buffer.from(d.split(',')[1],'base64');return [[1600,''],[800,'-800']].map(([w,x])=>sharp(B).resize(w).webp({quality:82,alphaQuality:100}).toFile(`${W}/assets/car/${n}${x}.webp`))}));
await b.close();s.close();
