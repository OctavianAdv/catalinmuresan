"use server";

import { headers } from "next/headers";
import { db, hasDb } from "@/lib/db";
import { notify } from "@/lib/mail";

export type ContactState = {
  status: "idle" | "ok" | "err" | "invalid" | "slow";
  /** valorile trimise, ca formularul să nu se golească după o eroare */
  values?: { name: string; email: string; topic: string; message: string };
};

// limită simplă: max 3 mesaje / 10 minute / IP (în memoria procesului)
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 3;
};

export async function sendMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  // câmp capcană pentru boți: oamenii nu-l văd, deci trebuie să fie gol
  if (String(form.get("website") || "")) return { status: "ok" };

  const name = String(form.get("name") || "").trim().slice(0, 120);
  const email = String(form.get("email") || "").trim().slice(0, 190);
  const topic = String(form.get("topic") || "").trim().slice(0, 80);
  const message = String(form.get("message") || "").trim().slice(0, 5000);
  const lang = form.get("lang") === "en" ? "en" : "ro";
  const values = { name, email, topic, message };
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) return { status: "invalid", values };

  const h = await headers();
  const ip = (h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "").trim().slice(0, 64);
  if (limited(ip || "local")) return { status: "slow", values };

  let saved = false, mailed = false;
  if (hasDb()) {
    try {
      await db().execute("INSERT INTO messages (name, email, topic, message, lang, ip) VALUES (?, ?, ?, ?, ?, ?)", [name, email, topic, message, lang, ip]);
      saved = true;
    } catch (e) {
      console.error("[contact] MySQL:", (e as Error).message);
    }
  }
  try {
    mailed = await notify({ name, email, topic, message, lang });
  } catch (e) {
    console.error("[contact] SMTP:", (e as Error).message);
  }
  return saved || mailed ? { status: "ok" } : { status: "err", values };
}
