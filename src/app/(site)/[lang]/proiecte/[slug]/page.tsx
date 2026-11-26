import NextLink from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import { isLang, ui, type Lang } from "@/lib/i18n";
import GenVisual from "@/components/GenVisual";
import Footer from "@/components/Footer";
import { Arrow } from "@/components/icons";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ lang: string; slug: string }> };

async function load({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const all = await getProjects(lang);
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  return { lang: lang as Lang, p: all[i], next: all[(i + 1) % all.length], i, n: all.length };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { p } = await load(props);
  return { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary, images: p.desktop ? [p.desktop] : undefined } };
}

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");

export default async function ProjectPage(props: Props) {
  const { lang, p, next, i, n } = await load(props);

  return (
    <main id="top">
      <section className="pp-hero">
        <div className="wrap">
          <NextLink className="back rv" href={`/${lang}#lucrari`}><Arrow s={14} /> {ui.back[lang]}</NextLink>
          <div className="pp-top">
            <div>
              <span className="label rv"><b>{pad(i + 1)}</b> / {pad(n)} · {p.category}</span>
              <h1 className="rv">{p.title}</h1>
              <p className="lead rv">{p.summary}</p>
              {(p.link || p.repo) && (
                <div className="hero-act rv">
                  {p.link && <a className="btn btn-accent" href={p.link} target="_blank" rel="noopener">{ui.live[lang]} <Arrow /></a>}
                  {p.repo && <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noopener">{ui.code[lang]}</a>}
                </div>
              )}
            </div>
            <aside className="card spec rv">
              <div className="spec-hd"><span className="label">{ui.overview[lang]}</span><span className="label">/{p.slug}</span></div>
              <dl>
                <dt>{ui.role[lang]}</dt><dd>{p.role}</dd>
                <dt>{ui.period[lang]}</dt><dd>{p.period}</dd>
                {p.link && <><dt>Live</dt><dd><a href={p.link} target="_blank" rel="noopener" className="acc">{host(p.link)} ↗</a></dd></>}
                {p.repo && <><dt>Repo</dt><dd><a href={p.repo} target="_blank" rel="noopener" className="acc">GitHub ↗</a></dd></>}
                <dt>{ui.tech[lang]}</dt><dd><div className="chips" style={{ justifyContent: "flex-end" }}>{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div></dd>
              </dl>
            </aside>
          </div>

          <div className="pp-shot rv">
            <div className="card frame">
              <div className="frame-bar"><i /><i /><i /><span>{p.link ? host(p.link) : p.repo ? host(p.repo) : p.slug}</span></div>
              <div className="frame-view">{p.desktop ? <img src={p.desktop} alt={p.title} /> : <div className="on"><GenVisual p={p} /></div>}</div>
              {p.mobile && <div className="phone"><div><img src={p.mobile} alt={`${p.title} — mobil`} /></div></div>}
            </div>
          </div>

          <div className="pp-body">
            <span className="label rv"><b>§</b> {lang === "ro" ? "Despre proiect" : "About the project"}</span>
            <div className="rv">
              <div className="pp-desc">{p.description.map((t) => <p key={t}>{t}</p>)}</div>
              {p.highlights.length > 0 && <ul className="pp-hl">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
            </div>
          </div>

          {p.gallery.length > 0 && (
            <div className="gal">
              {p.gallery.map((g) => <div key={g} className="card rv"><img src={g} alt={p.title} loading="lazy" /></div>)}
            </div>
          )}

          {next && next.slug !== p.slug && (
            <NextLink className="nxt rv" href={`/${lang}/proiecte/${next.slug}`}>
              <div><span className="label">{ui.next[lang]}</span><h2>{next.title}</h2></div>
              <span className="go"><Arrow s={22} /></span>
            </NextLink>
          )}
        </div>
      </section>
      <Footer lang={lang} />
    </main>
  );
}
