import "server-only";
import type { RowDataPacket } from "mysql2";
import seed from "../../data/seed-projects.json";
import { db, hasDb } from "./db";
import type { Lang } from "./i18n";

/** Rândul din MySQL (și forma folosită în admin). */
export type ProjectRow = {
  id: number;
  slug: string;
  sort: number;
  featured: number;
  published: number;
  period: string;
  link_url: string;
  repo_url: string;
  image_desktop: string;
  image_mobile: string;
  gallery: string | null;
  stack: string | null;
  title_ro: string; title_en: string;
  category_ro: string; category_en: string;
  role_ro: string; role_en: string;
  summary_ro: string | null; summary_en: string | null;
  description_ro: string | null; description_en: string | null;
  highlights_ro: string | null; highlights_en: string | null;
};

/** Proiectul gata de afișat, într-o singură limbă. */
export type Project = {
  slug: string;
  featured: boolean;
  period: string;
  link?: string;
  repo?: string;
  desktop?: string;
  mobile?: string;
  gallery: string[];
  stack: string[];
  title: string;
  category: string;
  role: string;
  summary: string;
  description: string[];
  highlights: string[];
};

const json = (s: string | null): string[] => { try { const v = JSON.parse(s || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
const lines = (s: string | null) => (s || "").split("\n").map((x) => x.trim()).filter(Boolean);
const paras = (s: string | null) => (s || "").split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);

export function toProject(r: ProjectRow, lang: Lang): Project {
  const pick = (ro: string | null, en: string | null) => (lang === "en" && en ? en : ro) || "";
  return {
    slug: r.slug,
    featured: Boolean(r.featured),
    period: lang === "en" ? r.period.replace(/prezent/gi, "present") : r.period,
    link: r.link_url || undefined,
    repo: r.repo_url || undefined,
    desktop: r.image_desktop || undefined,
    mobile: r.image_mobile || undefined,
    gallery: json(r.gallery),
    stack: json(r.stack),
    title: pick(r.title_ro, r.title_en),
    category: pick(r.category_ro, r.category_en),
    role: pick(r.role_ro, r.role_en),
    summary: pick(r.summary_ro, r.summary_en),
    description: paras(pick(r.description_ro, r.description_en)),
    highlights: lines(pick(r.highlights_ro, r.highlights_en)),
  };
}

/** Datele din data/seed-projects.json transformate în rânduri (când nu există MySQL). */
export function seedRows(): ProjectRow[] {
  return (seed as typeof seed).map((p, i) => ({
    id: i + 1, slug: p.slug, sort: (i + 1) * 10, featured: p.featured ? 1 : 0, published: 1,
    period: p.period, link_url: p.link_url, repo_url: p.repo_url, image_desktop: p.image_desktop, image_mobile: p.image_mobile,
    gallery: JSON.stringify(p.gallery), stack: JSON.stringify(p.stack),
    title_ro: p.title.ro, title_en: p.title.en, category_ro: p.category.ro, category_en: p.category.en,
    role_ro: p.role.ro, role_en: p.role.en, summary_ro: p.summary.ro, summary_en: p.summary.en,
    description_ro: p.description.ro.join("\n\n"), description_en: p.description.en.join("\n\n"),
    highlights_ro: p.highlights.ro.join("\n"), highlights_en: p.highlights.en.join("\n"),
  }));
}

export async function listRows(opts: { all?: boolean } = {}): Promise<ProjectRow[]> {
  if (!hasDb()) return seedRows();
  try {
    const [rows] = await db().query<(ProjectRow & RowDataPacket)[]>(
      `SELECT * FROM projects ${opts.all ? "" : "WHERE published = 1"} ORDER BY sort ASC, id ASC`
    );
    return rows;
  } catch (e) {
    console.error("[projects] MySQL indisponibil, folosesc datele locale:", (e as Error).message);
    return opts.all ? [] : seedRows();
  }
}

export async function getProjects(lang: Lang) {
  return (await listRows()).map((r) => toProject(r, lang));
}

export async function getRowById(id: number) {
  const [rows] = await db().query<(ProjectRow & RowDataPacket)[]>("SELECT * FROM projects WHERE id = ?", [id]);
  return rows[0];
}
