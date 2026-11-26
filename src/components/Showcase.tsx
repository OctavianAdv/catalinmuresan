"use client";

import NextLink from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import GenVisual from "./GenVisual";
import { Arrow } from "./icons";

const host = (u?: string) => (u ? u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "");

/** Lista de lucrări în stânga + previzualizare fixă (browser + telefon) în dreapta. */
export default function Showcase({ items, lang, label }: { items: Project[]; lang: string; label: string }) {
  const [cur, setCur] = useState(0);
  const p = items[cur];

  return (
    <div className="show">
      <ol className="show-list">
        {items.map((it, i) => (
          <li key={it.slug} className={`show-item rv${i === cur ? " on" : ""}`} style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}>
            <NextLink href={`/${lang}/proiecte/${it.slug}`} onPointerEnter={() => setCur(i)} onFocus={() => setCur(i)}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <h3>{it.title}</h3>
                <span className="c">{it.category}</span>
              </span>
              <span className="y">{it.period.split("—")[0].split("–")[0].trim()}</span>
              <span className="mob">{it.desktop ? <img src={it.desktop} alt={it.title} loading="lazy" /> : <GenVisual p={it} />}</span>
            </NextLink>
          </li>
        ))}
      </ol>

      <div className="stage rv" aria-hidden="true">
        <div className="card frame">
          <div className="frame-bar"><i /><i /><i /><span>{host(p.link) || host(p.repo) || p.slug}</span></div>
          <div className="frame-view">
            {items.map((it, i) =>
              it.desktop
                ? <img key={it.slug} src={it.desktop} alt="" className={i === cur ? "on" : ""} loading={i < 2 ? "eager" : "lazy"} />
                : <div key={it.slug} className={i === cur ? "on" : ""} style={{ position: "absolute", inset: 0 }}><GenVisual p={it} /></div>
            )}
          </div>
          <div className="phone" style={{ display: p.mobile ? undefined : "none" }}>
            <div>{items.map((it, i) => it.mobile && <img key={it.slug} src={it.mobile} alt="" className={i === cur ? "on" : ""} loading="lazy" />)}</div>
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
