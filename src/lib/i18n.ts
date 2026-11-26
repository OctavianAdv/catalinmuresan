export const LANGS = ["ro", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (x: string): x is Lang => (LANGS as readonly string[]).includes(x);

type T = { ro: string; en: string };
export const tr = (t: T, l: Lang) => t[l];

/** Textele interfeței. */
export const ui = {
  nav: { work: { ro: "Proiecte", en: "Work" }, experience: { ro: "Experiență", en: "Experience" }, about: { ro: "Despre", en: "About" } },
  cta: { ro: "Get In Touch", en: "Get In Touch" },
  heroBtn2: { ro: "Vezi proiectele", en: "See the work" },
  projectsTitle: { ro: "Proiecte <b>selectate</b>", en: "Selected <b>work</b>" },
  projectsKicker: { ro: "Portofoliu", en: "Portfolio" },
  projects: { ro: "proiecte", en: "projects" },
  more: { ro: "Toate proiectele", en: "All projects" },
  caseStudy: { ro: "Studiu de caz", en: "Case study" },
  expTitle: { ro: "Experiență <b>profesională</b>", en: "Professional <b>experience</b>" },
  expScore: { ro: "ani în software, DevOps și securitate", en: "years in software, DevOps and security" },
  offerPill: { ro: "Disponibil pentru proiecte", en: "Available for projects" },
  offerTitle: { ro: "Ai un proiect? <b>Hai să vorbim.</b>", en: "Got a project? <b>Let's talk.</b>" },
  offerText: { ro: "Aplicații web, servere Linux, CI/CD și securitate — livrate cap-coadă.", en: "Web apps, Linux servers, CI/CD and security — delivered end to end." },
  offerBtn: { ro: "Trimite un mesaj", en: "Send a message" },
  offerNote: { ro: "Durează 30 de secunde.", en: "Takes 30 seconds." },
  form: {
    name: { ro: "Nume", en: "Name" },
    email: { ro: "Email", en: "Email" },
    topic: { ro: "Despre ce e vorba?", en: "What is it about?" },
    topics: {
      ro: ["Site de prezentare", "Aplicație web / platformă", "Server Linux / DevOps", "Securitate / audit", "Altceva"],
      en: ["Presentation website", "Web app / platform", "Linux server / DevOps", "Security / audit", "Something else"],
    },
    message: { ro: "Mesajul tău", en: "Your message" },
    send: { ro: "Trimite cererea", en: "Send request" },
    sending: { ro: "Se trimite…", en: "Sending…" },
    back: { ro: "Înapoi", en: "Back" },
    ok: { ro: "Mesaj trimis. Îți răspund cât de repede pot.", en: "Message sent. I'll get back to you as soon as I can." },
    err: { ro: "Nu s-a putut trimite. Scrie-mi direct pe email.", en: "Couldn't send. Please email me directly." },
    invalid: { ro: "Completează numele, un email valid și un mesaj de minim 10 caractere.", en: "Please add your name, a valid email and a message of at least 10 characters." },
    slow: { ro: "Prea multe mesaje. Încearcă din nou peste câteva minute.", en: "Too many messages. Try again in a few minutes." },
  },
  stackTitle: { ro: "Competențe <b>tehnice</b>", en: "Technical <b>skills</b>" },
  awardsTitle: { ro: "Premii și <b>studii</b>", en: "Awards and <b>education</b>" },
  aboutCta: { ro: "Ai un proiect?", en: "Got a project?" },
  languages: { ro: "Limbi străine", en: "Languages" },
  contact: { ro: "Contact", en: "Contact" },
  localTime: { ro: "Ora locală", en: "Local time" },
  rights: { ro: "Toate drepturile rezervate", en: "All rights reserved" },
  floatTitle: { ro: "Ai un proiect în minte?", en: "Have a project in mind?" },
  floatText: { ro: "Hai să vorbim despre el.", en: "Let's talk about it." },
  back: { ro: "Toate proiectele", en: "All projects" },
  role: { ro: "Rol", en: "Role" },
  period: { ro: "Perioadă", en: "Period" },
  type: { ro: "Tip", en: "Type" },
  live: { ro: "Vezi live", en: "View live" },
  code: { ro: "Vezi pe GitHub", en: "View on GitHub" },
  next: { ro: "Următorul proiect", en: "Next project" },
  overview: { ro: "Pe scurt", en: "Overview" },
  tech: { ro: "Tehnologii", en: "Technologies" },
  notFound: { ro: "Pagina nu există.", en: "Page not found." },
  home: { ro: "Înapoi acasă", en: "Back home" },
} as const;

/** Conținutul CV-ului. */
export const profile = {
  name: "Mureșan Cătălin",
  fullName: "Mureșan Cătălin Ioan",
  initials: "CM",
  photo: "", // ex: "/me.png" (pune poza în public/) — ideal PNG fără fundal
  brandTop: "Cătălin",
  brandBottom: { ro: "<b>DevOps</b> Engineer", en: "<b>DevOps</b> Engineer" },
  since: 2019,
  location: "Turda, Cluj",
  timezone: "Europe/Bucharest",
  email: "octamures@gmail.com",
  phone: "+40 741 740 916",
  github: "https://github.com/OctavianAdv",
  site: "https://octaviantweaking.com",
  headline: { ro: "Cod, servere și <br/>securitate. <b>Livrate.</b>", en: "Code, servers and <br/>security. <b>Shipped.</b>" },
  subline: {
    ro: "Construiesc platforme și infrastructură<br/> pentru gaming, creatori și educație.",
    en: "I build platforms and infrastructure<br/> for gaming, creators and education.",
  },
  role: { ro: "Software Engineer", en: "Software Engineer" },
  roleText: { ro: "Activ din 2019. <br/>Informatică (EN) la UAB.", en: "Active since 2019. <br/>Computer Science at UAB." },
  about: {
    ro: [
      "Software engineer full-stack și DevOps, <b>activ din 2019</b>. Am pornit cu Octavian Tweaking, o suită de optimizare Windows, și am ajuns să construiesc platforme pentru festivaluri, agenții și universități.",
      "Acopăr tot ciclul: cod, infrastructură, CI/CD, release, monitorizare și securitate. Lucrez zilnic cu AI (Claude Code, ChatGPT) ca să livrez rapid și să automatizez munca repetitivă.",
    ],
    en: [
      "Full-stack and DevOps software engineer, <b>active since 2019</b>. I started with Octavian Tweaking, a Windows optimisation suite, and went on to build platforms for festivals, agencies and universities.",
      "I cover the whole cycle: code, infrastructure, CI/CD, releases, monitoring and security. I work with AI every day (Claude Code, ChatGPT) to ship fast and automate repetitive work.",
    ],
  },
  availability: { ro: "Remote, hibrid sau la birou", en: "Remote, hybrid or on-site" },
  languages: [
    { name: { ro: "Română", en: "Romanian" }, level: { ro: "Nativ", en: "Native" } },
    { name: { ro: "Engleză", en: "English" }, level: { ro: "B2", en: "B2" } },
  ],
};

export const tech = ["typescript", "react", "nextdotjs", "nodedotjs", "mysql", "docker", "nginx", "linux", "ubuntu", "githubactions"];

export const ticker = {
  ro: ["Cod până în producție", "CI/CD cu GitHub Actions", "Hardening servere Linux", "Monitorizare și alerting", "Backup-uri off-site", "Protecție DDoS"],
  en: ["Code to production", "CI/CD with GitHub Actions", "Linux server hardening", "Monitoring and alerting", "Off-site backups", "DDoS protection"],
};

export const stats = [
  { label: { ro: "Helium DRM Fixer", en: "Helium DRM Fixer" }, value: { ro: "227 <br/>descărcări", en: "227 <br/>downloads" } },
  { label: { ro: "Octavian Tweaking", en: "Octavian Tweaking" }, value: { ro: "500+ PC-uri <br/>optimizate", en: "500+ rigs <br/>tuned" } },
  { label: { ro: "In Extenso 2026", en: "In Extenso 2026" }, value: { ro: "Locul 1", en: "1st place" } },
  { label: { ro: "Activ din 2019", en: "Active since 2019" }, value: { ro: "Software &amp; <br/>DevOps", en: "Software &amp; <br/>DevOps" }, big: true },
];

export const experience = [
  {
    company: "TikMotionLab", url: "https://tikmotionlab.com",
    period: { ro: "Nov 2026 – prezent", en: "Nov 2026 – present" },
    role: { ro: "Software Developer", en: "Software Developer" },
    text: {
      ro: "Produs în pre-lansare pentru streamerii TikTok LIVE: <b>animații și alerte premium pentru cadouri</b>, pachete pentru battle-uri și animații personalizate.",
      en: "Pre-launch product for TikTok LIVE streamers: <b>premium gift animations and alerts</b>, battle packs and custom animations.",
    },
  },
  {
    company: "Bucharest Gaming Week", url: "https://bucharestgamingweek.ro",
    period: { ro: "2026 – prezent", en: "2026 – present" },
    role: { ro: "Web Developer", en: "Web Developer" },
    text: {
      ro: "Am înlocuit site-ul WordPress cu o <b>aplicație Next.js 16 complet custom</b>: bilingvă, page builder cu 30 de blocuri și admin propriu.",
      en: "Replaced the WordPress site with a <b>fully custom Next.js 16 app</b>: bilingual, a 30-block page builder and its own admin.",
    },
  },
  {
    company: "Freelance", url: "",
    period: { ro: "2026", en: "2026" },
    role: { ro: "Web Developer", en: "Web Developer" },
    text: {
      ro: "Site-uri pentru creatori (davidenko.ro, borisake.ro, xslayder.pro) și <b>site + CMS Strapi pe MySQL</b> pentru NEKO Marketing.",
      en: "Websites for creators (davidenko.ro, borisake.ro, xslayder.pro) and a <b>website + Strapi CMS on MySQL</b> for NEKO Marketing.",
    },
  },
  {
    company: "Octavian Tweaking", url: "https://octaviantweaking.com",
    period: { ro: "2019 – prezent", en: "2019 – present" },
    role: { ro: "Founder & Software Engineer", en: "Founder & Software Engineer" },
    text: {
      ro: "Suită de optimizare Windows pe <b>7 subsisteme</b>, validată cu PresentMon și LatencyMon, plus servere Linux și game hosting.",
      en: "Windows optimisation suite across <b>7 subsystems</b>, validated with PresentMon and LatencyMon, plus Linux servers and game hosting.",
    },
  },
];

export const awards = [
  {
    kicker: { ro: "Locul 1", en: "1st place" }, title: "In Extenso 2026",
    org: { ro: "Sesiunea de comunicări științifice · UAB", en: "Student scientific session · UAB" },
    text: {
      ro: "Lucrarea „S.C.A.N.”: căutare, analiză și validare de articole științifice cu AI și căutare federată pe 21 de baze academice.",
      en: "Paper “S.C.A.N.”: searching, analysing and validating research papers with AI and federated search across 21 academic databases.",
    },
  },
  {
    kicker: { ro: "Participant", en: "Participant" }, title: "Hackathon Brașov 2026",
    org: { ro: "Echipă de 3", en: "Team of 3" },
    text: {
      ro: "ADS — Academic Document Synchronizer: editor pentru fișe de disciplină cu asistent AI și audit semantic.",
      en: "ADS — Academic Document Synchronizer: a course-syllabus editor with an AI assistant and semantic audit.",
    },
  },
  {
    kicker: { ro: "2024 – 2027", en: "2024 – 2027" }, title: "Informatică (EN)",
    org: { ro: "Universitatea „1 Decembrie 1918” Alba Iulia", en: "“1 Decembrie 1918” University of Alba Iulia" },
    text: {
      ro: "Licență în Informatică, predată în limba engleză. În paralel am rescris sistemul de orar al universității.",
      en: "BSc in Computer Science, taught in English. Alongside it I rewrote the university's timetable system.",
    },
  },
];

export const skills: { group: T; items: string[] }[] = [
  { group: { ro: "Limbaje", en: "Languages" }, items: ["TypeScript", "JavaScript", "C# / .NET", "C", "C++", "Python", "PowerShell", "Bash"] },
  { group: { ro: "Web", en: "Web" }, items: ["React", "Next.js", "Angular", "Node.js", "Express", "Bun", "Strapi", "Prisma", "PostgreSQL", "MySQL / MariaDB"] },
  { group: { ro: "Linux", en: "Linux" }, items: ["Ubuntu", "Debian", "Rocky", "AlmaLinux", "Fedora", "Arch", "systemd", "LVM / RAID", "sysctl", "HestiaCP"] },
  { group: { ro: "DevOps", en: "DevOps" }, items: ["Docker / Compose", "Nginx / Apache", "Reverse proxy", "TLS (ACME)", "GitHub Actions", "Monitoring", "Off-site backup", "AWS"] },
  { group: { ro: "Securitate", en: "Security" }, items: ["SSH hardening", "Least privilege", "SELinux / AppArmor", "nftables / UFW", "Fail2ban / CrowdSec", "WAF", "DDoS", "auditd", "OWASP"] },
  { group: { ro: "Game hosting", en: "Game hosting" }, items: ["PaperMC", "JVM & GC tuning", "Instance isolation", "TPS / MSPT"] },
  { group: { ro: "Performanță Windows", en: "Windows performance" }, items: ["Scheduler", "Timer resolution", "MSI / IRQ affinity", "Frame pacing", "PresentMon", "CapFrameX", "LatencyMon", "WPA"] },
  { group: { ro: "AI", en: "AI" }, items: ["Claude Code", "ChatGPT", "OpenAI API", "Automation"] },
];

/** Textele layout-ului „fișă tehnică”. */
export const copy = {
  nav: [
    ["lucrari", { ro: "Lucrări", en: "Work" }],
    ["experienta", { ro: "Experiență", en: "Experience" }],
    ["premii", { ro: "Premii", en: "Awards" }],
    ["stack", { ro: "Stack", en: "Stack" }],
    ["contact", { ro: "Contact", en: "Contact" }],
  ] as const,
  contactBtn: { ro: "Contact", en: "Contact" },
  heroLabel: { ro: "Software Engineer · DevOps · Linux & Security", en: "Software Engineer · DevOps · Linux & Security" },
  heroIntro: {
    ro: "Construiesc platforme, infrastructură și unelte pentru <b>gaming, creatori de conținut și educație</b> — de la primul commit până la serverul din producție.",
    en: "I build platforms, infrastructure and tools for <b>gaming, content creators and education</b> — from the first commit to the production server.",
  },
  heroBtn1: { ro: "Vezi lucrările", en: "See the work" },
  heroBtn2: { ro: "Scrie-mi", en: "Get in touch" },
  spec: {
    title: { ro: "Fișă", en: "Spec" },
    status: { ro: "Status", en: "Status" },
    statusV: { ro: "Disponibil", en: "Available" },
    base: { ro: "Bază", en: "Based in" },
    since: { ro: "Activ din", en: "Active since" },
    focus: { ro: "Focus", en: "Focus" },
    focusV: { ro: "Full-stack · DevOps · Securitate", en: "Full-stack · DevOps · Security" },
    study: { ro: "Studii", en: "Education" },
    studyV: { ro: "Informatică (EN) · UAB", en: "Computer Science · UAB" },
    mode: { ro: "Mod", en: "Mode" },
  },
  metrics: [
    { n: 227, s: "", l: { ro: "descărcări pentru Helium DRM Fixer, din 8 versiuni", en: "Helium DRM Fixer downloads across 8 releases" } },
    { n: 500, s: "+", l: { ro: "PC-uri optimizate cu Octavian Tweaking", en: "rigs tuned with Octavian Tweaking" } },
    { n: 21, s: "", l: { ro: "baze academice interogate de S.C.A.N. (locul 1, In Extenso)", en: "academic databases searched by S.C.A.N. (1st place, In Extenso)" } },
    { n: 11, s: "", l: { ro: "proiecte livrate: platforme, site-uri și tool-uri open-source", en: "projects shipped: platforms, websites and open-source tools" } },
  ],
  work: { ro: "Lucrări selectate", en: "Selected work" },
  workP: { ro: "Platforme în producție. Alege un proiect pentru studiul de caz complet.", en: "Platforms in production. Pick a project for the full case study." },
  others: { ro: "Alte proiecte", en: "More projects" },
  caseStudy: { ro: "Studiu de caz", en: "Case study" },
  exp: { ro: "Experiență", en: "Experience" },
  expP: { ro: "Din 2019, de la un utilitar de optimizare la platforme pentru festivaluri, agenții și universități.", en: "Since 2019 — from an optimisation utility to platforms for festivals, agencies and universities." },
  awards: { ro: "Premii și studii", en: "Awards & education" },
  stack: { ro: "Stack tehnic", en: "Technical stack" },
  stackP: { ro: "Ce folosesc în producție, de la interfață până la kernel.", en: "What I use in production, from the UI down to the kernel." },
  contactT: { ro: "Ai un proiect?", en: "Got a project?" },
  contactT2: { ro: "Hai să-l construim.", en: "Let's build it." },
  contactLead: {
    ro: "Spune-mi pe scurt ce ai nevoie: un site, o platformă, un server care trebuie pus la punct sau securizat. Răspund de obicei în aceeași zi.",
    en: "Tell me briefly what you need: a website, a platform, a server that needs tuning or hardening. I usually reply the same day.",
  },
  formTitle: { ro: "Cerere nouă", en: "New request" },
  formNote: { ro: "Mesajul ajunge direct la mine.", en: "Your message comes straight to me." },
  phone: { ro: "Telefon", en: "Phone" },
  time: { ro: "Ora locală", en: "Local time" },
  footAbout: { ro: "Software engineer full-stack și DevOps din Turda, Cluj.", en: "Full-stack and DevOps software engineer from Turda, Cluj." },
  footNav: { ro: "Navigare", en: "Navigate" },
  footLinks: { ro: "Linkuri", en: "Links" },
  footLang: { ro: "Limbi", en: "Languages" },
  coords: "46.5667° N · 23.7850° E",
};
