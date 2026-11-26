"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  return (
    <a
      className="mail-btn"
      href={`mailto:${email}`}
      onClick={(e) => {
        if (!navigator.clipboard) return;
        e.preventDefault();
        navigator.clipboard.writeText(email).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1800);
          location.href = `mailto:${email}`;
        });
      }}
    >
      {email}
      <span>{done ? "✓ copiat" : "copiază"}</span>
    </a>
  );
}
