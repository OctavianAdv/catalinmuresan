import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

const COOKIE = "cm_admin";
const secret = () => {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET lipsește sau are sub 32 de caractere");
  return new TextEncoder().encode(s);
};

/** Verifică user + parolă față de .env (ADMIN_USER + ADMIN_PASSWORD_HASH, sau ADMIN_PASSWORD în clar). */
export async function checkCredentials(user: string, pass: string) {
  const U = process.env.ADMIN_USER;
  if (!U || user !== U) return false;
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (hash) return bcrypt.compare(pass, hash);
  const plain = process.env.ADMIN_PASSWORD;
  return Boolean(plain) && pass === plain;
}

export async function startSession(user: string) {
  const token = await new SignJWT({ sub: user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7,
    secure: process.env.NODE_ENV === "production" && process.env.INSECURE_COOKIES !== "1",
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function currentAdmin(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

/** Folosit în paginile și acțiunile din /admin. */
export async function requireAdmin() {
  const u = await currentAdmin();
  if (!u) redirect("/admin/login");
  return u;
}
