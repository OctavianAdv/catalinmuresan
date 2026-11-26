import "server-only";
import mysql from "mysql2/promise";

const g = globalThis as unknown as { __pool?: mysql.Pool };

export const hasDb = () => Boolean(process.env.DB_USER && process.env.DB_NAME);

export function db() {
  if (!hasDb()) throw new Error("Baza de date nu e configurată (DB_USER / DB_NAME)");
  if (!g.__pool) {
    g.__pool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME,
      charset: "utf8mb4",
      connectionLimit: 5,
      dateStrings: true,
    });
  }
  return g.__pool;
}
