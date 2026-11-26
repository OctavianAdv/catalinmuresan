"use client";

import NextLink from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import GenVisual from "./GenVisual";
import { Arrow } from "./icons";

const host = (u?: string) => (u ? u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "");
const year = (p: string) => p.split("—")[0].split("–")[0].trim();

/** Lista de lucrări în stânga + previzualizare fixă (browser + telefon) în dreapta. */
export default function Showcase({ items, lang, label }: { items: Project[]; lang: string; label: string }) {
  const [cur, setCur] = useState(0);
  const p = items[cur];

  return (
    <div className="show">
      {/* clasa `rv` (animația la scroll) rămâne fixă; elementul activ e marcat prin data-on */}
      <ul className="show-list rv">
        {items.map((it, i) => (
          <li key={it.slug} className="show-item" data-on={i === cur ? "" : undefined}>
            <NextLink href={`/${lang}/proiecte/${it.slug}`} onPointerEnter={() => setCur(i)} onFocus={() => setCur(i)}>
              <span>
                <h3>{it.title}</h3>
                <span className="c">{it.category}</span>
              </span>
              <span className="y">{year(it.period)}</span>
              <span className="mob">{it.desktop ? <img src={it.desktop} alt={it.title} loading="lazy" /> : <GenVisual p={it} />}</span>
            </NextLink>
          </li>
        ))}
      </ul>

      <div className="stage rv" aria-hidden="true">
        <div className="card frame">
          <div className="frame-bar"><i /><i /><i /><span>{host(p.link) || host(p.repo) || p.title}</span></div>
          <div className="frame-view">
            {items.map((it, i) =>
              it.desktop
                ? <img key={it.slug} src={it.desktop} alt="" data-on={i === cur ? "" : undefined} loading={i < 2 ? "eager" : "lazy"} />
                : <div key={it.slug} data-on={i === cur ? "" : undefined}><GenVisual p={it} /></div>
            )}
          </div>
          <div className="phone" style={{ display: p.mobile ? undefined : "none" }}>
            <div>{items.map((it, i) => it.mobile && <img key={it.slug} src={it.mobile} alt="" data-on={i === cur ? "" : undefined} loading="lazy" />)}</div>
          </div>
        </div>
        <div className="stage-cap">
          <div>
            <p>{p.summary}</p>
            <div className="chips">{p.stack.slice(0, 5).map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </div>
          <NextLink className="btn btn-ghost btn-sm" href={`/${lang}/proiecte/${p.slug}`} tabIndex={-1}>{label} <Arrow s={14} /></NextLink>
        </div>
      </div>
    </div>
  );
}
