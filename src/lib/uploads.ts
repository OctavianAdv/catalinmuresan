import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

/** Folderul unde se salvează imaginile încărcate din admin (servite la /media/...). */
export const uploadDir = () => path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.UPLOAD_DIR || "uploads");

const TYPES: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/avif": ".avif", "image/gif": ".gif" };
export const MIME: Record<string, string> = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif" };
const MAX = 8 * 1024 * 1024;

/** Salvează un fișier imagine și întoarce URL-ul public, sau null dacă nu s-a trimis nimic. */
export async function saveImage(file: FormDataEntryValue | null): Promise<string | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;
  const ext = TYPES[file.type];
  if (!ext) throw new Error(`Tip de fișier nepermis: ${file.type || "necunoscut"} (doar JPG, PNG, WebP, AVIF, GIF)`);
  if (file.size > MAX) throw new Error("Imaginea depășește 8 MB");
  const buf = Buffer.from(await file.arrayBuffer());
  const month = new Date().toISOString().slice(0, 7);
  const name = `${crypto.randomBytes(8).toString("hex")}${ext}`;
  const dir = path.join(/*turbopackIgnore: true*/ uploadDir(), month);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(/*turbopackIgnore: true*/ dir, name), buf);
  return `/media/${month}/${name}`;
}
