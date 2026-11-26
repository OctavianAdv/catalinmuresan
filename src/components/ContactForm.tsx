"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/actions/contact";
import { copy, ui, type Lang } from "@/lib/i18n";
import { Arrow } from "./icons";

export default function ContactForm({ lang }: { lang: Lang }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });
  const f = ui.form;
  const v = state.values;

  return (
    <div className="card form-card rv" style={{ "--d": ".1s" } as React.CSSProperties}>
      <div className="spec-hd">
        <span className="label"><span className="led" />{copy.formTitle[lang]}</span>
        <span className="label">/contact</span>
      </div>
      {state.status === "ok" ? (
        <p className="note ok">{f.ok[lang]}</p>
      ) : (
        <form className="form" action={action} key={JSON.stringify(v || {})}>
          <input type="hidden" name="lang" value={lang} />
          <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <div className="row">
            <div><label htmlFor="c-name">{f.name[lang]}</label><input id="c-name" name="name" required maxLength={120} autoComplete="name" defaultValue={v?.name} /></div>
            <div><label htmlFor="c-email">{f.email[lang]}</label><input id="c-email" name="email" type="email" required maxLength={190} autoComplete="email" defaultValue={v?.email} /></div>
          </div>
          <div>
            <label htmlFor="c-topic">{f.topic[lang]}</label>
            <select id="c-topic" name="topic" defaultValue={v?.topic}>{f.topics[lang].map((t) => <option key={t}>{t}</option>)}</select>
          </div>
          <div>
            <label htmlFor="c-msg">{f.message[lang]}</label>
            <textarea id="c-msg" name="message" required minLength={10} maxLength={5000} defaultValue={v?.message} />
          </div>
          {state.status !== "idle" && <p className="note err">{f[state.status][lang]}</p>}
          <button className="btn btn-accent" disabled={pending}>{pending ? f.sending[lang] : f.send[lang]} <Arrow /></button>
          <small>{copy.formNote[lang]}</small>
        </form>
      )}
    </div>
  );
}
