"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { checkCredentials, endSession, requireAdmin, startSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { saveImage } from "@/lib/uploads";

const refresh = () => revalidatePath("/", "layout");
const s = (f: FormData, k: string, max = 255) => String(f.get(k) ?? "").trim().slice(0, max);
const list = (v: string) => JSON.stringify(v.split(/[\n,]/).map((x) => x.trim()).filter(Boolean));

// ---------- autentificare ----------
const tries = new Map<string, { n: number; t: number }>();

export async function login(_prev: { error?: string; user?: string }, f: FormData): Promise<{ error?: string; user?: string }> {
  const user = s(f, "user", 80), pass = String(f.get("pass") ?? "");
  const rec = tries.get(user) || { n: 0, t: Date.now() };
  if (Date.now() - rec.t > 15 * 60_000) { rec.n = 0; rec.t = Date.now(); }
  if (rec.n >= 8) return { error: "Prea multe încercări. Așteaptă 15 minute.", user };
  if (!(await checkCredentials(user, pass))) {
    rec.n++; tries.set(user, rec);
    return { error: "Utilizator sau parolă greșită.", user };
  }
  tries.delete(user);
  await startSession(user);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

// ---------- proiecte ----------
export async function saveProject(_prev: { error?: string }, f: FormData): Promise<{ error?: string }> {
  await requireAdmin();
  const id = Number(f.get("id") || 0);
  const slug = s(f, "slug", 120).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
  if (!slug) return { error: "Slug-ul e obligatoriu (ex. proiectul-meu)." };
  if (!s(f, "title_ro")) return { error: "Titlul în română e obligatoriu." };

  let desktop = s(f, "image_desktop_cur"), mobile = s(f, "image_mobile_cur");
  let gallery: string[] = [];
  try { gallery = JSON.parse(String(f.get("gallery_cur") || "[]")); } catch {}
  try {
    desktop = (await saveImage(f.get("image_desktop"))) ?? (f.get("image_desktop_del") ? "" : desktop);
    mobile = (await saveImage(f.get("image_mobile"))) ?? (f.get("image_mobile_del") ? "" : mobile);
    const remove = new Set(f.getAll("gallery_del").map(String));
    gallery = gallery.filter((g) => !remove.has(g));
    for (const file of f.getAll("gallery")) { const url = await saveImage(file); if (url) gallery.push(url); }
  } catch (e) {
    return { error: (e as Error).message };
  }

  const v = {
    slug, sort: Number(f.get("sort") || 0), featured: f.get("featured") ? 1 : 0, published: f.get("published") ? 1 : 0,
    period: s(f, "period", 80), link_url: s(f, "link_url"), repo_url: s(f, "repo_url"),
    image_desktop: desktop, image_mobile: mobile, gallery: JSON.stringify(gallery), stack: list(s(f, "stack", 2000)),
    title_ro: s(f, "title_ro", 160), title_en: s(f, "title_en", 160),
    category_ro: s(f, "category_ro", 160), category_en: s(f, "category_en", 160),
    role_ro: s(f, "role_ro", 160), role_en: s(f, "role_en", 160),
    summary_ro: s(f, "summary_ro", 2000), summary_en: s(f, "summary_en", 2000),
    description_ro: s(f, "description_ro", 60000), description_en: s(f, "description_en", 60000),
    highlights_ro: s(f, "highlights_ro", 4000), highlights_en: s(f, "highlights_en", 4000),
  };
  const cols = Object.keys(v), vals = Object.values(v);
  try {
    if (id) {
      await db().execute(`UPDATE projects SET ${cols.map((c) => `${c} = ?`).join(", ")} WHERE id = ?`, [...vals, id]);
    } else {
      await db().execute(`INSERT INTO projects (${cols.join(", ")}) VALUES (${cols.map(() => "?").join(", ")})`, vals);
    }
  } catch (e) {
    const msg = (e as Error).message;
    return { error: msg.includes("Duplicate") ? "Există deja un proiect cu acest slug." : `Eroare MySQL: ${msg}` };
  }
  refresh();
  redirect("/admin?saved=1");
}

export async function deleteProject(f: FormData) {
  await requireAdmin();
  await db().execute("DELETE FROM projects WHERE id = ?", [Number(f.get("id"))]);
  refresh();
  redirect("/admin");
}

export async function toggleProject(f: FormData) {
  await requireAdmin();
  const field = f.get("field") === "featured" ? "featured" : "published";
  await db().execute(`UPDATE projects SET ${field} = 1 - ${field} WHERE id = ?`, [Number(f.get("id"))]);
  refresh();
  redirect("/admin");
}

/** Mută proiectul o poziție în sus/jos și renumerotează ordinea (10, 20, 30…). */
export async function moveProject(f: FormData) {
  await requireAdmin();
  const id = Number(f.get("id")), dir = f.get("dir") === "up" ? -1 : 1;
  const [rows] = await db().query<RowDataPacket[]>("SELECT id FROM projects ORDER BY sort ASC, id ASC");
  const ids = rows.map((r) => r.id as number);
  const i = ids.indexOf(id), j = i + dir;
  if (i >= 0 && j >= 0 && j < ids.length) {
    [ids[i], ids[j]] = [ids[j], ids[i]];
    for (let k = 0; k < ids.length; k++) await db().execute("UPDATE projects SET sort = ? WHERE id = ?", [(k + 1) * 10, ids[k]]);
  }
  refresh();
  redirect("/admin");
}

// ---------- mesaje ----------
export async function setMessageStatus(f: FormData) {
  await requireAdmin();
  const st = String(f.get("status"));
  if (!["nou", "citit", "raspuns", "arhivat"].includes(st)) return;
  await db().execute<ResultSetHeader>("UPDATE messages SET status = ? WHERE id = ?", [st, Number(f.get("id"))]);
  redirect(`/admin/mesaje${f.get("back") ? `?f=${encodeURIComponent(String(f.get("back")))}` : ""}`);
}

export async function deleteMessage(f: FormData) {
  await requireAdmin();
  await db().execute("DELETE FROM messages WHERE id = ?", [Number(f.get("id"))]);
  redirect("/admin/mesaje");
}
