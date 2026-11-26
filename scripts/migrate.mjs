// Creează tabelele MySQL și, dacă tabela `projects` e goală, o populează din data/seed-projects.json.
// Rulare: npm run db:migrate   (citește .env din folderul curent)
import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

try { process.loadEnvFile(".env"); } catch {}
try { process.loadEnvFile(".env.local"); } catch {}

const { DB_HOST = "127.0.0.1", DB_PORT = "3306", DB_USER, DB_PASSWORD = "", DB_NAME } = process.env;
if (!DB_USER || !DB_NAME) {
  console.error("Lipsesc DB_USER / DB_NAME în .env");
  process.exit(1);
}

const root = process.cwd();
const find = (...cands) => cands.map((c) => path.join(root, c)).find((p) => fs.existsSync(p));
const schemaFile = find("db/schema.sql");
const seedFile = find("data/seed-projects.json");

const conn = await mysql.createConnection({
  host: DB_HOST, port: Number(DB_PORT), user: DB_USER, password: DB_PASSWORD, database: DB_NAME,
  multipleStatements: true, charset: "utf8mb4",
});

await conn.query(fs.readFileSync(schemaFile, "utf8"));
console.log("✓ Tabele create / verificate");

const [[{ n }]] = await conn.query("SELECT COUNT(*) AS n FROM projects");
if (n === 0 && seedFile) {
  const seed = JSON.parse(fs.readFileSync(seedFile, "utf8"));
  let sort = 0;
  for (const p of seed) {
    sort += 10;
    await conn.execute(
      `INSERT INTO projects (slug, sort, featured, published, period, link_url, repo_url, image_desktop, image_mobile, gallery, stack,
        title_ro, title_en, category_ro, category_en, role_ro, role_en, summary_ro, summary_en,
        description_ro, description_en, highlights_ro, highlights_en)
       VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        p.slug, sort, p.featured ? 1 : 0, p.period, p.link_url, p.repo_url, p.image_desktop, p.image_mobile,
        JSON.stringify(p.gallery), JSON.stringify(p.stack),
        p.title.ro, p.title.en, p.category.ro, p.category.en, p.role.ro, p.role.en, p.summary.ro, p.summary.en,
        p.description.ro.join("\n\n"), p.description.en.join("\n\n"), p.highlights.ro.join("\n"), p.highlights.en.join("\n"),
      ]
    );
  }
  console.log(`✓ ${seed.length} proiecte adăugate`);
} else {
  console.log(`• Tabela projects are deja ${n} rânduri, nu adaug nimic`);
}
await conn.end();
