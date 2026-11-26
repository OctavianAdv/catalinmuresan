"use client";

import { useEffect, useState } from "react";

/** Scrie și șterge pe rând rolurile, ca într-un terminal. */
export default function RoleTyper({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = roles[0].length, dir = -1, timer: ReturnType<typeof setTimeout>;
    const step = () => {
      const word = roles[i];
      n += dir;
      setText(word.slice(0, Math.max(n, 0)));
      if (dir > 0 && n >= word.length) { dir = -1; timer = setTimeout(step, 1900); return; }
      if (dir < 0 && n <= 0) { i = (i + 1) % roles.length; dir = 1; timer = setTimeout(step, 250); return; }
      timer = setTimeout(step, dir > 0 ? 70 : 35);
    };
    timer = setTimeout(step, 2200);
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <p className="role">
      <i>role:</i> <span>{text}<span className="caret" /></span>
    </p>
  );
}
