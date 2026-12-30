// Turns a real photo studio (a 360 degree light photo) into the small picture the paint reflects.
// Usage: node prepare-light.mjs studio_small_09_1k.hdr output-folder
// Saved darker than full white so highlights fit in a normal picture. car.js makes the lamps bright again.
import {HDRLoader} from "three/examples/jsm/loaders/HDRLoader.js";import {FloatType} from "three";import fs from "fs";import sharp from "sharp";
const [,,src,out]=process.argv,b=fs.readFileSync(src),L=new HDRLoader;L.setDataType(FloatType);
const t=L.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),o=Buffer.alloc(t.width*t.height*3);
for(let i=0;i<t.width*t.height;i++)for(let j=0;j<3;j++)o[i*3+j]=255*Math.pow(Math.min(1,t.data[i*4+j]/2),1/2.2);
await sharp(o,{raw:{width:t.width,height:t.height,channels:3}}).webp({quality:88}).toFile(out+"/studio.webp");
