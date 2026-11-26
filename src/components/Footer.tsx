import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-big" aria-hidden="true">{profile.last}</div>
        <div className="foot-row">
          <span>© {new Date().getFullYear()} {profile.fullName}</span>
          <span>Construit cu Next.js · paleta „Ember &amp; Ion”</span>
          <a href="#top">Înapoi sus ↑</a>
        </div>
      </div>
    </footer>
  );
}
