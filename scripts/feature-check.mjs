// One-off check of slider settings + add-from-link. Safe to delete.
import { readFileSync, writeFileSync } from "fs";

const env = {};
for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z_]+)="?([^"]*)"?$/);
  if (m) env[m[1]] = m[2];
}
const base = "http://localhost:3123";
const h = { "Content-Type": "application/json", "x-admin-token": env.ADMIN_TOKEN };
const out = [];
const log = (s) => { out.push(s); writeFileSync("feature-check.txt", out.join("\n")); };

for (let i = 0; i < 90; i++) {
  try { await fetch(base + "/api/highlights/settings"); break; } catch { await new Promise((r) => setTimeout(r, 2000)); }
}
try {
  const before = await (await fetch(base + "/api/highlights/settings")).json();
  log("GET settings " + JSON.stringify(before));
  let r = await fetch(base + "/api/highlights/settings", { method: "PUT", headers: h, body: JSON.stringify({ autoplay: false, intervalSeconds: 99 }) });
  log(`PUT clamp ${r.status} ${JSON.stringify(await r.json())}`);
  log("GET after " + JSON.stringify(await (await fetch(base + "/api/highlights/settings")).json()));
  r = await fetch(base + "/api/highlights/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: "{}" });
  log(`PUT no token ${r.status}`);
  r = await fetch(base + "/api/highlights/settings", { method: "PUT", headers: h, body: JSON.stringify(before) });
  log(`PUT restore ${r.status} ${JSON.stringify(await r.json())}`);

  r = await fetch(base + "/api/highlights", { method: "POST", headers: h, body: JSON.stringify({ url: "http://127.0.0.1/x.jpg" }) });
  log(`POST private link ${r.status} ${JSON.stringify(await r.json())}`);
  r = await fetch(base + "/api/highlights", { method: "POST", headers: h, body: JSON.stringify({ url: "https://example.com/" }) });
  log(`POST web page link ${r.status} ${JSON.stringify(await r.json())}`);
  r = await fetch(base + "/api/highlights", { method: "POST", headers: h, body: JSON.stringify({ url: "https://picsum.photos/1600/700.jpg" }) });
  const added = await r.json();
  log(`POST image link ${r.status} ${JSON.stringify(added)}`);
  if (r.ok) {
    const img = await fetch(base + added.url);
    log(`GET image ${img.status} ${img.headers.get("content-type")}`);
    const d = await fetch(`${base}/api/highlights?id=${encodeURIComponent(added.id)}`, { method: "DELETE", headers: h });
    log(`DELETE ${d.status}`);
  }
} catch (e) {
  log("ERROR " + e.message);
}
log("DONE");
