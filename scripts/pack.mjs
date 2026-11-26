// După `next build`: asamblează folderul deploy/ — tot ce trebuie urcat pe server.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "deploy");
const dist = process.env.NEXT_DIST_DIR || ".next";
const standalone = path.join(root, dist, "standalone");
if (!fs.existsSync(standalone)) {
  console.error("Lipsește .next/standalone. Rulează `npm run build` (cu output: \"standalone\").");
  process.exit(1);
}

// curăță doar folderul nostru de build
if (fs.existsSync(out)) fs.rmSync(out, { recursive: true, force: true });

const cp = (from, to) => fs.cpSync(path.join(root, from), path.join(out, to), { recursive: true });
fs.cpSync(standalone, out, { recursive: true });
cp(`${dist}/static`, `${dist}/static`);
cp("public", "public");
cp("db/schema.sql", "db/schema.sql");
cp("data/seed-projects.json", "data/seed-projects.json");
cp("scripts/migrate.mjs", "scripts/migrate.mjs");
cp("scripts/hash-password.mjs", "scripts/hash-password.mjs");
cp(".env.example", ".env.example");
// nu publicăm .env-ul local
for (const f of [".env", ".env.local"]) fs.rmSync(path.join(out, f), { force: true });

// fișierul de pornire (cPanel / HestiaCP / Plesk / pm2 îl caută de obicei ca app.js)
fs.writeFileSync(path.join(out, "app.js"), `// Pornire: node app.js
try { process.loadEnvFile(require("path").join(__dirname, ".env")); } catch {}
process.chdir(__dirname);
require("./server.js");
`);

const pkg = JSON.parse(fs.readFileSync(path.join(out, "package.json"), "utf8"));
pkg.scripts = { start: "node app.js", "db:migrate": "node scripts/migrate.mjs", "hash-password": "node scripts/hash-password.mjs" };
fs.writeFileSync(path.join(out, "package.json"), JSON.stringify(pkg, null, 2));

fs.writeFileSync(path.join(out, "DEPLOY.md"), `# Pornire pe server

Cerințe: Node.js 20.12+ și o bază de date MySQL 5.7+ / 8 (sau MariaDB 10.4+).

1. Urcă tot conținutul acestui folder pe server (ex. ~/catalinmuresan).
2. Copiază \`.env.example\` în \`.env\` și completează DB_*, ADMIN_USER, SITE_URL.
3. Generează parola de admin și cheia de sesiune:
   \`npm run hash-password -- "parola-ta-lunga"\`  → copiază cele două rânduri în .env
4. Creează tabelele și proiectele inițiale: \`npm run db:migrate\`
5. Pornește: \`npm start\`  (sau setează \`app.js\` ca startup file în panoul de hosting)
6. Pune un reverse proxy (Nginx / Apache) cu HTTPS către portul din .env (implicit 3000).

Admin: https://domeniul-tau.ro/admin
Imaginile încărcate din admin stau în UPLOAD_DIR (implicit ./uploads) — fă-le backup.
`);

let files = 0, bytes = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p); else { files++; bytes += fs.statSync(p).size; }
});
walk(out);
console.log(`\n✓ deploy/ gata: ${files} fișiere, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
console.log("  Urcă folderul pe server și urmează pașii din deploy/DEPLOY.md\n");
