// Try the booking on this computer. Not part of the published site.
// Practice mode: bookings are answered by this file, so nothing reaches the real calendar and no emails go out.
// Start it with: node .claude/booking-preview.js
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "website");
const port = Number(process.env.PORT) || 4197;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
const calls = {};                                      // practice bookings: code -> slot, first name, business
const json = (res, o) => setTimeout(() => res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(o)), 700);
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
  const file = path.join(root, name.endsWith("/") ? name + "index.html" : name);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end("Not found"); return; }
    const ext = path.extname(file), head = { "Content-Type": types[ext] || "application/octet-stream", "Cache-Control": "no-store" };
    if (ext === ".html") {
      data = data.toString().replace(/data-book="[^"]*"/, 'data-book="/practice"');
    }
    if (file.endsWith("main.js")) data = data.toString().replaceAll("https://marcoseo.com/book.html?booking=", "book.html?booking=").replace("https://api.web3forms.com/submit", "/practice-backup");
    res.writeHead(200, head).end(data);
  });
}).listen(port, "127.0.0.1", () => console.log("http://localhost:" + port + "/book.html"));
