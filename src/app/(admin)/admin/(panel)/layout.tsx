import NextLink from "next/link";
import type { RowDataPacket } from "mysql2";
import { requireAdmin } from "@/lib/auth";
import { db, hasDb } from "@/lib/db";
import { logout } from "@/actions/admin";
import AdminNav from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  let unread = 0;
  if (hasDb()) {
    try {
      const [r] = await db().query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM messages WHERE status = 'nou'");
      unread = Number(r[0]?.n || 0);
    } catch {}
  }
  return (
    <div className="adm">
      <aside className="adm-side">
        <NextLink href="/admin" className="brand">
          <span className="brand-av">CM</span>
          <span className="brand-nm"><span>Admin</span><span>{user}</span></span>
        </NextLink>
        <AdminNav unread={unread} />
        <span className="sp" />
        <a href="/ro" target="_blank" rel="noopener">Vezi site-ul ↗</a>
        <form action={logout}><button style={{ width: "100%" }}>Ieșire</button></form>
      </aside>
      <main className="adm-main">
        {!hasDb() && (
          <p className="warn">
            Baza de date nu e configurată. Completează <code>DB_HOST</code>, <code>DB_USER</code>, <code>DB_PASSWORD</code>, <code>DB_NAME</code> în
            <code> .env</code> și rulează <code>npm run db:migrate</code>. Până atunci site-ul afișează proiectele din <code>data/seed-projects.json</code>.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
