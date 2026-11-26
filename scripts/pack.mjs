// După `next build`, verifică folderul out/ și afișează ce trebuie urcat pe server.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
if (!fs.existsSync(out)) {
  console.error("Nu există folderul out/. Rulează mai întâi `npm run build`.");
  process.exit(1);
}
let files = 0, bytes = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p); else { files++; bytes += fs.statSync(p).size; }
});
walk(out);
console.log(`\n✓ Site gata de urcat: ${files} fișiere, ${(bytes / 1024 / 1024).toFixed(1)} MB în ${out}`);
console.log("  Urcă TOT conținutul folderului out/ în public_html (sau rădăcina domeniului).\n");
