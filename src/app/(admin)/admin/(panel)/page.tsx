import NextLink from "next/link";
import { hasDb } from "@/lib/db";
import { listRows } from "@/lib/projects";
import { deleteProject, moveProject, toggleProject } from "@/actions/admin";
import ConfirmButton from "@/components/admin/ConfirmButton";

export default async function ProjectsAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const rows = await listRows({ all: true });
  const db = hasDb();
  const { saved } = await searchParams;

  return (
    <>
      <div className="adm-hd">
        <div>
          <h1>Proiecte</h1>
          <p>{rows.length} proiecte · ordinea de aici e ordinea de pe site. „Recomandat” = apare primul în carusel.</p>
        </div>
        {db && <NextLink className="btn btn-accent" href="/admin/proiecte/nou">+ Proiect nou</NextLink>}
      </div>
      {saved && <p className="note ok" style={{ marginBottom: 20 }}>Proiectul a fost salvat.</p>}

      <div className="card panel" style={{ padding: "20px 8px" }}>
        {rows.length === 0 ? (
          <p className="empty">Niciun proiect încă.</p>
        ) : (
          <table className="tbl">
            <thead><tr><th /><th>Proiect</th><th className="hide-m">Stare</th><th className="hide-m">Ordine</th><th /></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id}>
                  <td><div className="thumb">{(r.image_mobile || r.image_desktop) && <img src={r.image_desktop || r.image_mobile} alt="" />}</div></td>
                  <td>
                    <div className="t">{r.title_ro}</div>
                    <div className="s">/{r.slug} · {r.category_ro}</div>
                  </td>
                  <td className="hide-m">
                    <div className="inl">
                      <span className={`badge${r.published ? " ok" : ""}`}>{r.published ? "Publicat" : "Ascuns"}</span>
                      {r.featured ? <span className="badge acc">Recomandat</span> : null}
                    </div>
                  </td>
                  <td className="hide-m">
                    {db && (
                      <div className="inl">
                        <form action={moveProject}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="dir" value="up" /><button className="ibtn" disabled={i === 0} aria-label="Sus">↑</button></form>
                        <form action={moveProject}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="dir" value="down" /><button className="ibtn" disabled={i === rows.length - 1} aria-label="Jos">↓</button></form>
                      </div>
                    )}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {db ? (
                      <div className="inl">
                        <form action={toggleProject}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="field" value="published" /><button className="ibtn">{r.published ? "Ascunde" : "Publică"}</button></form>
                        <form action={toggleProject}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="field" value="featured" /><button className="ibtn">{r.featured ? "★" : "☆"}</button></form>
                        <NextLink className="ibtn" href={`/admin/proiecte/${r.id}`}>Editează</NextLink>
                        <form action={deleteProject}><input type="hidden" name="id" value={r.id} /><ConfirmButton message={`Ștergi definitiv „${r.title_ro}”?`}>Șterge</ConfirmButton></form>
                      </div>
                    ) : <span className="badge">doar citire</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
