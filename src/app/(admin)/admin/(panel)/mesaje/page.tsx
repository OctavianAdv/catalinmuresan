import NextLink from "next/link";
import type { RowDataPacket } from "mysql2";
import { db, hasDb } from "@/lib/db";
import { deleteMessage, setMessageStatus } from "@/actions/admin";
import ConfirmButton from "@/components/admin/ConfirmButton";

type Msg = { id: number; name: string; email: string; topic: string; message: string; lang: string; status: string; created_at: string };
const FILTERS = [["", "Toate active"], ["nou", "Noi"], ["citit", "Citite"], ["raspuns", "Răspuns dat"], ["arhivat", "Arhivate"]] as const;
const LABEL: Record<string, string> = { nou: "Nou", citit: "Citit", raspuns: "Răspuns dat", arhivat: "Arhivat" };

export default async function Messages({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  if (!hasDb()) return <p className="empty">Mesajele se salvează în MySQL. Configurează baza de date din .env.</p>;
  const { f = "" } = await searchParams;
  const where = FILTERS.some(([k]) => k === f) && f ? "WHERE status = ?" : "WHERE status <> 'arhivat'";
  const [rows] = await db().query<(Msg & RowDataPacket)[]>(`SELECT * FROM messages ${where} ORDER BY created_at DESC LIMIT 200`, f ? [f] : []);

  return (
    <>
      <div className="adm-hd">
        <div><h1>Mesaje</h1><p>Cererile trimise din formularul de pe site.</p></div>
        <div className="inl" style={{ flexWrap: "wrap" }}>
          {FILTERS.map(([k, label]) => (
            <NextLink key={k} href={k ? `/admin/mesaje?f=${k}` : "/admin/mesaje"} className={`ibtn${f === k ? " on" : ""}`} style={f === k ? { color: "#fff", borderColor: "var(--accent)" } : undefined}>{label}</NextLink>
          ))}
        </div>
      </div>

      {rows.length === 0 && <div className="card"><p className="empty">Niciun mesaj aici.</p></div>}
      {rows.map((m) => (
        <article key={m.id} className="card msg">
          <header>
            <div>
              <strong>{m.name}</strong> <span className={`badge${m.status === "nou" ? " acc" : m.status === "raspuns" ? " ok" : ""}`}>{LABEL[m.status]}</span>
              <div className="meta">{m.topic} · {m.created_at} · {m.lang.toUpperCase()}</div>
            </div>
            <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.topic}`)}`}>{m.email} ↗</a>
          </header>
          <p>{m.message}</p>
          <div className="inl">
            {(["citit", "raspuns", "arhivat", "nou"] as const).filter((s) => s !== m.status).map((s) => (
              <form key={s} action={setMessageStatus}>
                <input type="hidden" name="id" value={m.id} /><input type="hidden" name="status" value={s} /><input type="hidden" name="back" value={f} />
                <button className="ibtn">Marchează: {LABEL[s].toLowerCase()}</button>
              </form>
            ))}
            <form action={deleteMessage}><input type="hidden" name="id" value={m.id} /><ConfirmButton message="Ștergi definitiv mesajul?">Șterge</ConfirmButton></form>
          </div>
        </article>
      ))}
    </>
  );
}
