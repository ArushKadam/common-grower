// Try the booking designs on this computer. Not part of the published site.
// Practice mode: bookings are answered by this file, so nothing reaches the real calendar and no emails go out.
// A bar at the bottom swaps the design (the files in source/booking-looks). Start it with: node .claude/booking-preview.js
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "website"), looks = path.join(__dirname, "..", "source", "booking-looks");
const port = Number(process.env.PORT) || 4197;
const NAMES = { card: "One card", ticket: "Job ticket", night: "After hours", texts: "Text thread" };
const DEFAULT = fs.readFileSync(path.join(__dirname, "..", "source", "build.js"), "utf8").match(/BOOKING_LOOK="(\w+)"/)[1];
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
const calls = {};                                      // practice bookings: code -> slot, first name, business
const json = (res, o) => setTimeout(() => res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(o)), 700);
const bar = (look) => `<style>@media (max-width: 640px) { .js .bq[data-at="help"] .bq__foot { bottom: 68px !important; } } footer { padding-bottom: 80px; }</style><div id="looks" style="position:fixed;z-index:99;left:50%;bottom:12px;transform:translateX(-50%);display:flex;gap:4px;max-width:calc(100vw - 16px);padding:5px;border-radius:14px;background:#1B1E22;box-shadow:0 10px 30px -8px rgba(0,0,0,.45);font:500 14px/1.15 Geist,Arial,sans-serif">
${Object.entries(NAMES).map(([id, n], i) => `<a href="?look=${id}" ${id === look ? 'aria-current="true"' : ""} style="display:grid;place-items:center;min-height:44px;padding:0 12px;border-radius:10px;text-align:center;text-decoration:none;${id === look ? "background:#FF9254;color:#1B1E22" : "color:#fff"}">${i + 1}. ${n}</a>`).join("")}</div>`;
http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost"), name = decodeURIComponent(url.pathname);
  if (name === "/practice") {
    if (req.method === "GET") {
      const code = url.searchParams.get("booking");
      if (code) return json(res, calls[code] ? { found: true, ...calls[code], meet: "" } : { found: false });
      return json(res, { taken: Object.values(calls).map((c) => c.slot) });
    }
    let body = "";
    req.on("data", (d) => (body += d)).on("end", () => {
      const d = JSON.parse(body);
      if (d.action === "cancel") delete calls[d.code];
      else if (d.action === "move") calls[d.code].slot = d.slot;
      else { d.code = require("crypto").randomBytes(16).toString("hex"); calls[d.code] = { slot: d.slot, first: d.name.split(" ")[0], business: d.business }; }
      console.log("practice", body);
      json(res, { success: true, code: d.code, meet: "" });
    });
    return;
  }
  const ask = url.searchParams.get("look"), look = [ask, (req.headers.cookie || "").match(/look=(\w+)/)?.[1], DEFAULT].find((x) => NAMES[x]);
  const file = path.join(root, name.endsWith("/") ? name + "index.html" : name);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end("Not found"); return; }
    const ext = path.extname(file), head = { "Content-Type": types[ext] || "application/octet-stream", "Cache-Control": "no-store" };
    if (ext === ".html") {
      data = data.toString().replace(/data-book="[^"]*"/, 'data-book="/practice"').replace(/style\.css\?v=\w+/, "$&&look=" + look);
      if (!url.searchParams.has("bare")) data = data.replace("</body>", bar(look) + "</body>");
      head["Set-Cookie"] = "look=" + look + "; Path=/";
    }
    if (file.endsWith("style.css")) data = data.toString().split("/* booking look */")[0] + fs.readFileSync(path.join(looks, look + ".css"));
    if (file.endsWith("main.js")) data = data.toString().replaceAll("https://marcoseo.com/book.html?booking=", "book.html?booking=").replace("https://api.web3forms.com/submit", "/practice-backup");
    res.writeHead(200, head).end(data);
  });
}).listen(port, "127.0.0.1", () => console.log("http://localhost:" + port + "/book.html"));
