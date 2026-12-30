// Takes the still picture of the hood after the blower, for visitors who do not get the moving water. Run it after make-pictures.mjs.
//   node source/coating-photo/make-dried.mjs <preview address, such as http://localhost:4173> <folder that has sharp and puppeteer-core in node_modules> <chrome.exe>
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const [site, tools, chrome] = process.argv.slice(2), need = createRequire(join(resolve(tools), "x.js")), sharp = need("sharp"), browser = await need("puppeteer-core").launch({ executablePath: chrome, headless: "new" });
const OUT = fileURLToPath(new URL("../../website/assets/coating/", import.meta.url));
for (const [phone, w, h, quality, tail] of [[false, 1840, 1380, 72, ""], [true, 1000, 1250, 66, "-phone"]]) {
  const page = await browser.newPage(); await page.setViewport({ width: w, height: h }); await page.goto(site + "/privacy.html");
  const png = await page.evaluate(async phone => {
    const c = await (await import("/assets/coating/water.js")).mount(phone); c.canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh"; document.body.append(c.canvas);
    await new Promise(r => setTimeout(r, 300)); c.pass("wind"); c.peek(4); return c.canvas.toDataURL("image/png").split(",")[1];
  }, phone);
  const r = await sharp(Buffer.from(png, "base64")).resize(w, h).webp({ quality, effort: 6 }).toFile(OUT + "dried" + tail + ".webp"); console.log("dried" + tail, r.width, Math.round(r.size / 1024) + " KB");
}
await browser.close();
