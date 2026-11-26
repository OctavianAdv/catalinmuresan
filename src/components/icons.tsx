const S = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Arrow = ({ s = 16 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" {...S} strokeWidth="2.2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
);
export const Check = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" {...S} strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg>
);
export const Mail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...S} strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
);
export const Phone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...S} strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
);
export const Pin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...S} strokeWidth="2"><path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const Link = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...S} strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></svg>
);
