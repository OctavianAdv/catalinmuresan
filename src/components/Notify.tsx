"use client";

import { useEffect, useState } from "react";
import { profile, type Lang } from "@/lib/i18n";

const TEXT = {
  ro: { now: "acum", title: "Disponibil pentru proiecte noi", body: "Ai un site, o platformă sau un server de pus la punct? Răspund de obicei în aceeași zi.", close: "Închide" },
  en: { now: "now", title: "Available for new projects", body: "Need a website, a platform or a server sorted out? I usually reply the same day.", close: "Close" },
};

/** Notificare în stilul bannerelor iOS: apare după hero, dispare la secțiunea de contact, se poate închide. */
export default function Notify({ lang }: { lang: Lang }) {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(true);
  const t = TEXT[lang];

  useEffect(() => {
    setClosed(sessionStorage.getItem("cm-notify") === "0");
    const f = () => {
      const c = document.getElementById("contact")?.getBoundingClientRect();
      const atContact = c ? c.top < innerHeight * 0.9 : false;
      setShow(scrollY > innerHeight * 0.9 && !atContact);
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const close = () => { setClosed(true); sessionStorage.setItem("cm-notify", "0"); };
  const on = show && !closed;

  return (
    <div className={`ios${on ? " on" : ""}`} role="status" aria-hidden={!on}>
      <a href={`/${lang}#contact`} tabIndex={on ? 0 : -1} onClick={close}>
        <span className="ios-ic" aria-hidden="true">{profile.initials}</span>
        <span className="ios-txt">
          <span className="ios-hd"><strong>{profile.name}</strong><time>{t.now}</time></span>
          <span className="ios-t">{t.title}</span>
          <span className="ios-b">{t.body}</span>
        </span>
      </a>
      <button className="ios-x" onClick={close} aria-label={t.close} tabIndex={on ? 0 : -1}>×</button>
    </div>
  );
}
