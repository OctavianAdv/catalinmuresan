import Link from "next/link";
import type { CSSProperties } from "react";
import { experience, metrics, profile, projects, recognition, skills } from "@/data/site";
import RoleTyper from "@/components/RoleTyper";
import WorkIndex from "@/components/WorkIndex";
import CopyEmail from "@/components/CopyEmail";
import Footer from "@/components/Footer";
import { BrowserShot, PhoneShot, shot } from "@/components/Visual";

const ARROW = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
);
const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const years = new Date().getFullYear() - profile.since;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero" id="top">
        <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <div className="dots" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div>
            <p className="prompt rv"><b>~/cv</b> <em>$</em> whoami</p>
            <h1>
              <span className="ln"><span>{profile.first}</span></span>
              <span className="ln l2"><span className="spark">{profile.last}.</span></span>
            </h1>
            <RoleTyper roles={profile.roles} />
            <p className="hero-intro rv" style={{ "--d": ".2s" } as CSSProperties}>{profile.intro}</p>
            <div className="hero-actions rv" style={{ "--d": ".3s" } as CSSProperties}>
              <a className="btn btn-hot" href="#lucrari">Vezi lucrările {ARROW}</a>
              <a className="btn btn-line" href={profile.github} target="_blank" rel="noopener">GitHub ↗</a>
            </div>
          </div>

          <aside className="sys rv" style={{ "--d": ".25s" } as CSSProperties} aria-label="Profil pe scurt">
            <div className="sys-bar"><i /><i /><i /><span>profile.sys</span></div>
            <div className="sys-id">
              <span className="avatar">{profile.initials}</span>
              <div><strong>{profile.fullName}</strong><small>{profile.location} · RO</small></div>
            </div>
            <ul className="sys-rows">
              <li><span>status</span><span className="ok">● disponibil</span></li>
              <li><span>uptime</span><span>din {profile.since} · {years} ani</span></li>
              <li><span>focus</span><span>{profile.roles.join(" · ")}</span></li>
              <li><span>studii</span><span>Informatică (EN) · UAB</span></li>
              <li><span>mod lucru</span><span>{profile.availability}</span></li>
            </ul>
            <div className="sys-log">
              <div><b>✓</b> bucharestgamingweek.ro <em>· live</em></div>
              <div><b>✓</b> octaviantweaking.com <em>· live</em></div>
              <div><b>✓</b> In Extenso 2026 <em>· locul 1</em></div>
              <div><b>◌</b> tikmotionlab.com <em>· pre-lansare</em></div>
            </div>
          </aside>
        </div>
      </section>

      {/* ============ METRICI ============ */}
      <div className="wrap">
        <div className="metrics">
          {metrics.map((m, i) => (
            <div className="metric rv" key={m.label} style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
              <strong><span data-count={m.value}>{m.value}</span><span className="spark">{m.suffix}</span></strong>
              <p>{m.label}</p>
              <small>{m.source}</small>
            </div>
          ))}
        </div>
      </div>

      {/* ============ LUCRĂRI ============ */}
      <section className="sec" id="lucrari">
        <div className="wrap">
          <div className="sec-hd rv">
            <div><span className="tag"><b>01</b> Lucrări selectate</span><h2>Platforme reale,<br /><span className="spark">în producție.</span></h2></div>
            <p>{projects.length} proiecte: produse proprii, platforme pentru evenimente, agenții și universități, tool-uri open-source.</p>
          </div>

          <div>
            {featured.map((p, i) => (
              <article className="case" key={p.slug} style={{ "--hue": p.hue } as CSSProperties}>
                <div className="case-vis rv">
                  <BrowserShot p={p} src={shot(p, "desktop")} priority={i === 0} />
                  {shot(p, "m") && <PhoneShot src={shot(p, "m")!} alt={`${p.title} pe telefon`} />}
                </div>
                <div className="rv" style={{ "--d": ".1s" } as CSSProperties}>
                  <p className="case-no">{pad(i + 1)} <span>/ {p.category}</span></p>
                  <h3>{p.title}</h3>
                  <p className="case-sum">{p.summary}</p>
                  <ul className="checks">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                  <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                  <div className="case-act">
                    <Link className="btn btn-line btn-sm" href={`/proiecte/${p.slug}/`}>Studiu de caz {ARROW}</Link>
                    {p.link && <a className="btn btn-sm" href={p.link.url} target="_blank" rel="noopener">{p.link.label} ↗</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="sec-hd rv" style={{ marginTop: 100, marginBottom: 28 }}>
            <div><span className="tag"><b>+{rest.length}</b> Alte proiecte</span></div>
          </div>
          <WorkIndex items={rest} start={featured.length + 1} />
        </div>
      </section>

      {/* ============ EXPERIENȚĂ ============ */}
      <section className="sec" id="experienta">
        <div className="wrap xp">
          <div className="xp-side rv">
            <span className="tag"><b>02</b> Experiență</span>
            <h2 className="h2">Ce am<br /><span className="spark">construit.</span></h2>
            <p>De la un utilitar de optimizare pornit în 2019 la platforme pentru festivaluri, agenții și universități.</p>
            <div className="xp-years"><strong className="spark">{years}+</strong><span>ani de<br />experiență</span></div>
          </div>
          <ol className="xp-list">
            {experience.map((e) => (
              <li className="xp-item rv" key={e.company}>
                <span className="xp-per">{e.period}</span>
                <h3>{e.role}</h3>
                <p className="xp-co">{e.url ? <a href={e.url} target="_blank" rel="noopener">{e.company}</a> : e.company}</p>
                <p>{e.text}</p>
                <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ PREMII & STUDII ============ */}
      <section className="sec" id="premii">
        <div className="wrap">
          <div className="sec-hd rv">
            <div><span className="tag"><b>03</b> Premii &amp; studii</span><h2>Recunoaștere.</h2></div>
          </div>
          <div className="rec">
            {recognition.map((r, i) => (
              <article className={`rcard rv${i === 0 ? " gold" : ""}`} key={r.title} style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
                <span className="kick">{r.kicker}</span>
                {i === 0 && <span className="big spark">#1</span>}
                <h3>{r.title}</h3>
                <p className="org">{r.org}</p>
                <p>{r.text}</p>
                <div className="chips">{r.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STACK ============ */}
      <section className="sec" id="stack">
        <div className="wrap">
          <div className="sec-hd rv">
            <div><span className="tag"><b>04</b> Stack</span><h2>Unelte de lucru.</h2></div>
            <p>{skills.reduce((n, g) => n + g.items.length, 0)} tehnologii pe care le folosesc în producție, de la front-end la kernel tuning.</p>
          </div>
          <div className="stack rv">
            {skills.map((g) => (
              <div className="st" key={g.group}>
                <h3>{g.group}<span>{pad(g.items.length)}</span></h3>
                <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DESPRE + CONTACT ============ */}
      <section className="sec" id="contact">
        <div className="wrap">
          <div className="about">
            <div className="rv">
              <span className="tag"><b>05</b> Despre</span>
              <p className="about-lead">Îmi place să duc un produs <span className="spark">de la idee la server</span> — și să rămână rapid, sigur și ușor de întreținut după lansare.</p>
            </div>
            <div className="about-txt rv" style={{ "--d": ".1s" } as CSSProperties}>
              {profile.about.map((t) => <p key={t}>{t}</p>)}
              <div className="facts">
                <div><span>Locație</span><strong>{profile.location}</strong></div>
                <div><span>Mod de lucru</span><strong>{profile.availability}</strong></div>
                {profile.languages.map((l) => <div key={l.name}><span>{l.name}</span><strong>{l.level}</strong></div>)}
              </div>
            </div>
          </div>

          <div className="cta rv">
            <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
            <span className="tag"><b>●</b> Disponibil pentru proiecte noi</span>
            <h2>Ai un proiect?<br /><span className="spark">Hai să-l construim.</span></h2>
            <div className="cta-row">
              <CopyEmail email={profile.email} />
              <a className="btn btn-line" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </div>
            <div className="cta-links">
              <a href={profile.github} target="_blank" rel="noopener">github.com/OctavianAdv ↗</a>
              <a href={profile.site} target="_blank" rel="noopener">octaviantweaking.com ↗</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
