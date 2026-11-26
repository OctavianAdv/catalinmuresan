import { copy, profile, type Lang } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <p className="foot-name">{profile.fullName}</p>
            <p>{copy.footAbout[lang]}</p>
          </div>
          <div>
            <h4>{copy.footNav[lang]}</h4>
            <ul>{copy.nav.map(([id, l]) => <li key={id}><a href={`/${lang}#${id}`}>{l[lang]}</a></li>)}</ul>
          </div>
          <div>
            <h4>{copy.footLinks[lang]}</h4>
            <ul>
              <li><a href={profile.github} target="_blank" rel="noopener">GitHub</a></li>
              <li><a href={profile.site} target="_blank" rel="noopener">Octavian Tweaking</a></li>
              <li><a href={`mailto:${profile.email}`}>Email</a></li>
            </ul>
          </div>
          <div>
            <h4>{copy.footLang[lang]}</h4>
            <ul>
              <li><a href="/ro" hrefLang="ro">Română</a></li>
              <li><a href="/en" hrefLang="en">English</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bar">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location} · {copy.coords}</span>
          <a href="#top">↑ top</a>
        </div>
      </div>
    </footer>
  );
}
