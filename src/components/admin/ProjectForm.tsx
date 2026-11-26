"use client";

import { useActionState } from "react";
import { saveProject } from "@/actions/admin";
import type { ProjectRow } from "@/lib/projects";

const arr = (s: string | null | undefined): string[] => { try { const v = JSON.parse(s || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };

function Txt({ name, label, hint, def, area, full, req }: { name: string; label: string; hint?: string; def?: string | number | null; area?: boolean; full?: boolean; req?: boolean }) {
  return (
    <div className={`fld${full ? " full" : ""}`}>
      <label htmlFor={name}>{label} {hint && <em>— {hint}</em>}</label>
      {area
        ? <textarea id={name} name={name} defaultValue={def ?? ""} required={req} />
        : <input id={name} name={name} type="text" defaultValue={def ?? ""} required={req} />}
    </div>
  );
}

function ImageField({ name, label, cur, mobile }: { name: string; label: string; cur?: string; mobile?: boolean }) {
  return (
    <div className="fld">
      <label>{label}</label>
      <div className="imgf">
        <div className={`prev${mobile ? " m" : ""}`}>{cur && <img src={cur} alt="" />}</div>
        <div className="fld">
          <input type="file" name={name} accept="image/jpeg,image/png,image/webp,image/avif,image/gif" />
          <input type="hidden" name={`${name}_cur`} value={cur || ""} />
          {cur && <label className="check"><input type="checkbox" name={`${name}_del`} /> Șterge imaginea</label>}
        </div>
      </div>
    </div>
  );
}

export default function ProjectForm({ row }: { row?: ProjectRow }) {
  const [state, action, pending] = useActionState(saveProject, {});
  const gallery = arr(row?.gallery);
  const L = (k: keyof ProjectRow) => (row ? (row[k] as string | null) : "");

  return (
    <form action={action}>
      <input type="hidden" name="id" value={row?.id || ""} />

      <section className="card panel">
        <h2>General</h2>
        <div className="fgrid">
          <Txt name="slug" label="Slug" hint="apare în link: /ro/proiecte/slug" def={row?.slug} req />
          <Txt name="period" label="Perioadă" hint="ex. 2026 sau 2019 — prezent" def={row?.period} />
          <Txt name="link_url" label="Link live" hint="https://…" def={row?.link_url} />
          <Txt name="repo_url" label="Link GitHub" hint="opțional" def={row?.repo_url} />
          <Txt name="stack" label="Tehnologii" hint="separate prin virgulă" def={arr(row?.stack).join(", ")} full />
          <div className="fld">
            <label className="check"><input type="checkbox" name="published" defaultChecked={row ? Boolean(row.published) : true} /> Publicat pe site</label>
          </div>
          <div className="fld">
            <label className="check"><input type="checkbox" name="featured" defaultChecked={Boolean(row?.featured)} /> Recomandat</label>
          </div>
          <input type="hidden" name="sort" value={row?.sort ?? 999} />
        </div>
      </section>

      <section className="card panel">
        <h2>Imagini</h2>
        <div className="fgrid">
          <ImageField name="image_desktop" label="Captură desktop (1440×900) — pagina proiectului" cur={row?.image_desktop} />
          <ImageField name="image_mobile" label="Captură telefon (390×844) — cardul din carusel" cur={row?.image_mobile} mobile />
          <div className="fld full">
            <label>Galerie <em>— imagini în plus pe pagina proiectului</em></label>
            <input type="hidden" name="gallery_cur" value={JSON.stringify(gallery)} />
            {gallery.length > 0 && (
              <div className="inl" style={{ flexWrap: "wrap", gap: 14, marginBottom: 6 }}>
                {gallery.map((g) => (
                  <label key={g} className="imgf check">
                    <span className="prev"><img src={g} alt="" /></span>
                    <span><input type="checkbox" name="gallery_del" value={g} /> șterge</span>
                  </label>
                ))}
              </div>
            )}
            <input type="file" name="gallery" multiple accept="image/jpeg,image/png,image/webp,image/avif,image/gif" />
          </div>
        </div>
      </section>

      {(["ro", "en"] as const).map((l) => (
        <section className="card panel" key={l}>
          <h2>{l === "ro" ? "Română" : "English"}</h2>
          <div className="fgrid">
            <Txt name={`title_${l}`} label="Titlu" def={L(`title_${l}`)} req={l === "ro"} />
            <Txt name={`category_${l}`} label="Categorie" def={L(`category_${l}`)} />
            <Txt name={`role_${l}`} label="Rolul tău" def={L(`role_${l}`)} />
            <Txt name={`summary_${l}`} label="Rezumat" hint="o frază, apare pe card" def={L(`summary_${l}`)} />
            <Txt name={`highlights_${l}`} label="Puncte cheie" hint="câte unul pe rând" def={L(`highlights_${l}`)} area />
            <Txt name={`description_${l}`} label="Descriere" hint="paragrafe separate printr-un rând gol" def={L(`description_${l}`)} area />
          </div>
        </section>
      ))}

      <div className="sticky-act">
        {state.error && <p className="note err" style={{ flex: 1 }}>{state.error}</p>}
        <button className="btn btn-accent" disabled={pending}>{pending ? "Se salvează…" : "Salvează proiectul"}</button>
      </div>
    </form>
  );
}
