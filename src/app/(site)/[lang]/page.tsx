import NextLink from "next/link";
import { notFound } from "next/navigation";
import { getProjects } from "@/lib/projects";
import { awards, copy, experience, isLang, profile, skills } from "@/lib/i18n";
import Showcase from "@/components/Showcase";
import ContactForm from "@/components/ContactForm";
import GenVisual from "@/components/GenVisual";
import Clock from "@/components/Clock";
import Footer from "@/components/Footer";
import { Arrow } from "@/components/icons";

// proiectele vin din MySQL, deci pagina se generează la fiecare cerere
export const dynamic = "force-dynamic";

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const Html = ({ as: Tag = "p", html, className }: { as?: "p" | "span" | "h2"; html: string; className?: string }) => (
  <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
);
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function SecHead({ n, title, text }: { n: string; title: string; text?: string }) {
  return (
    <div className="sec-hd rv">
      <span className="label"><b>§{n}</b></span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : <span />}
      <div className="hr" />
      <i className="cross" style={{ left: -5, bottom: -5 }} />
      <i className="cross" style={{ right: -5, bottom: -5 }} />
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const projects = await getProjects(lang);
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const years = new Date().getFullYear() - profile.since;
  const [first, last] = [profile.name.split(" ")[1], profile.name.split(" ")[0]];

  return (
    <main id="top">
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="label rv"><span className="led" />{copy.heroLabel[lang]}</span>
              <h1>
                <span className="ln"><span>{first}</span></span>
                <span className="ln"><span>{last}.</span></span>
              </h1>
              <Html className="hero-intro rv" html={copy.heroIntro[lang]} />
              <div className="hero-act rv" style={d(0.1)}>
                <a className="btn btn-accent" href="#lucrari">{copy.heroBtn1[lang]} <Arrow /></a>
                <a className="btn btn-ghost" href="#contact">{copy.heroBtn2[lang]}</a>
              </div>
            </div>

            <aside className="card spec rv" style={d(0.15)}>
              <div className="spec-hd"><span className="label">{copy.spec.title[lang]}</span><span className="label">cv.{lang}</span></div>
              <dl>
                <dt>{copy.spec.status[lang]}</dt><dd><span className="label" style={{ color: "var(--text)" }}><span className="led" />{copy.spec.statusV[lang]}</span></dd>
                <dt>{copy.spec.base[lang]}</dt><dd>{profile.location}</dd>
                <dt>{copy.spec.since[lang]}</dt><dd>{profile.since} · {years} {lang === "ro" ? "ani" : "yrs"}</dd>
                <dt>{copy.spec.focus[lang]}</dt><dd>{copy.spec.focusV[lang]}</dd>
                <dt>{copy.spec.study[lang]}</dt><dd>{copy.spec.studyV[lang]}</dd>
                <dt>{copy.spec.mode[lang]}</dt><dd>{profile.availability[lang]}</dd>
              </dl>
            </aside>
          </div>

          <div className="metrics rv">
            {copy.metrics.map((m) => (
              <div className="metric" key={m.n}>
                <strong><span data-count={m.n}>{m.n}</span><em>{m.s}</em></strong>
                <p>{m.l[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== §01 LUCRĂRI ===== */}
      <section className="sec" id="lucrari">
        <div className="wrap">
          <SecHead n="01" title={copy.work[lang]} text={copy.workP[lang]} />
          <Showcase items={featured} lang={lang} label={copy.caseStudy[lang]} />

          {rest.length > 0 && (
            <div className="more">
              <div className="more-hd rv"><span className="label"><b>+{rest.length}</b> {copy.others[lang]}</span></div>
              <div className="grid3">
                {rest.map((p, i) => (
                  <NextLink key={p.slug} href={`/${lang}/proiecte/${p.slug}`} className="card tile rv" style={d((i % 3) * 0.06)}>
                    <div className="tile-img">{p.desktop ? <img src={p.desktop} alt={p.title} loading="lazy" /> : <GenVisual p={p} />}</div>
                    <div className="tile-b">
                      <div className="top"><span className="label">{p.category}</span><span className="go"><Arrow s={14} /></span></div>
                      <h3>{p.title}</h3>
                      <p>{p.summary}</p>
                    </div>
                  </NextLink>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===== §02 EXPERIENȚĂ ===== */}
      <section className="sec" id="experienta">
        <div className="wrap">
          <SecHead n="02" title={copy.exp[lang]} text={copy.expP[lang]} />
          <ol className="xp">
            {experience.map((e) => (
              <li className="xp-row rv" key={e.company}>
                <span className="xp-per">
                  {/prezent|present/.test(e.period[lang]) ? <span className="now"><span className="led" />{e.period[lang]}</span> : e.period[lang]}
                </span>
                <div>
                  <h3>{e.role[lang]}</h3>
                  <p className="xp-co">{e.url ? <a href={e.url} target="_blank" rel="noopener">{e.company}</a> : e.company}</p>
                </div>
                <Html className="xp-txt" html={e.text[lang]} />
                <div className="hr" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== §03 PREMII ===== */}
      <section className="sec" id="premii">
        <div className="wrap">
          <SecHead n="03" title={copy.awards[lang]} />
          <div className="aw-grid">
            {awards.map((a, i) => (
              <article key={a.title} className={`card aw rv${i === 0 ? " first" : ""}`} style={d(i * 0.06)}>
                <span className="label">{i === 0 && <span className="led" />}{a.kicker[lang]}</span>
                {i === 0 && <span className="rank">#01</span>}
                <h3>{a.title}</h3>
                <span className="org">{a.org[lang]}</span>
                <p>{a.text[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== §04 STACK ===== */}
      <section className="sec" id="stack">
        <div className="wrap">
          <SecHead n="04" title={copy.stack[lang]} text={copy.stackP[lang]} />
          <div className="matrix">
            {skills.map((g) => (
              <div className="mx rv" key={g.group.ro}>
                <h3>{g.group[lang]}<span>{String(g.items.length).padStart(2, "0")}</span></h3>
                <p>{g.items.map((x, i) => <span key={x}>{i > 0 && <i>/</i>}{x}</span>)}</p>
                <div className="hr" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== §05 CONTACT ===== */}
      <section className="sec" id="contact">
        <div className="wrap">
          <SecHead n="05" title={copy.nav[4][1][lang]} />
          <div className="contact">
            <div className="rv">
              <h2>{copy.contactT[lang]}<br /><span>{copy.contactT2[lang]}</span></h2>
              <p className="contact-lead">{copy.contactLead[lang]}</p>
              <div className="direct">
                <a href={`mailto:${profile.email}`}><span>Email</span><span>{profile.email}</span><Arrow s={14} /></a>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`}><span>{copy.phone[lang]}</span><span>{profile.phone}</span><Arrow s={14} /></a>
                <a href={profile.github} target="_blank" rel="noopener"><span>GitHub</span><span>{host(profile.github)}</span><Arrow s={14} /></a>
                <div><span>{copy.time[lang]}</span><span>{profile.location}</span><Clock tz={profile.timezone} /></div>
              </div>
            </div>
            <ContactForm lang={lang} />
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </main>
  );
}
