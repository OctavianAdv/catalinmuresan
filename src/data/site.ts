/* =========================================================================
   TOT CONȚINUTUL SITE-ULUI E AICI.
   Proiect nou: copiază un obiect din `projects`, schimbă `slug` (unic, fără
   spații) și textele. Imaginile se pun în public/projects/<folder>/:
     desktop.jpg (1440×900), 2.jpg, 3.jpg (secțiuni), m.jpg (telefon 390×844)
   ========================================================================= */

export type Project = {
  slug: string;
  title: string;
  category: string;
  period: string;
  role: string;
  summary: string;
  description: string[];
  highlights: string[];
  stack: string[];
  link?: { label: string; url: string };
  repo?: { label: string; url: string };
  shots?: string; // folderul din public/projects; lipsă = vizual generat
  hue?: string; // culoarea de accent a proiectului (pe hover și în pagina lui)
  featured?: boolean;
  note?: string;
};

export const profile = {
  name: "Mureșan Cătălin",
  fullName: "Mureșan Cătălin Ioan",
  first: "Cătălin",
  last: "Mureșan",
  initials: "CM",
  roles: ["Software Engineer", "DevOps", "Linux & Security"],
  since: 2019,
  location: "Turda, Cluj",
  timezone: "Europe/Bucharest",
  email: "octamures@gmail.com",
  phone: "+40 741 740 916",
  github: "https://github.com/OctavianAdv",
  site: "https://octaviantweaking.com",
  availability: "Remote, hibrid sau la birou",
  intro:
    "Software engineer full-stack și DevOps. Construiesc produse, platforme și infrastructură pentru gaming, creatori de conținut și educație — de la cod până în producție.",
  about: [
    "Activ din 2019. Am pornit cu Octavian Tweaking, o suită de optimizare Windows pe care o dezvolt și o distribui public, și am ajuns să administrez servere Linux, infrastructură de game hosting și platforme folosite de festivaluri, agenții și universități.",
    "Acopăr tot ciclul: cod, infrastructură, CI/CD, release, monitorizare și securitate. Lucrez zilnic cu AI (Claude Code, ChatGPT), ceea ce îmi permite să livrez rapid și să automatizez munca repetitivă.",
  ],
  languages: [
    { name: "Română", level: "Nativ" },
    { name: "Engleză", level: "B2" },
  ],
};

export const metrics = [
  { value: 227, suffix: "", label: "descărcări Helium DRM Fixer", source: "GitHub Releases" },
  { value: 500, suffix: "+", label: "PC-uri optimizate cu Octavian Tweaking", source: "octaviantweaking.com" },
  { value: 21, suffix: "", label: "baze academice interogate simultan de S.C.A.N.", source: "In Extenso 2026" },
  { value: 30, suffix: "", label: "blocuri în page builder-ul BGW", source: "bucharestgamingweek.ro" },
];

export const experience = [
  {
    period: "Nov 2026 — prezent",
    role: "Software Developer",
    company: "TikMotionLab",
    url: "https://tikmotionlab.com",
    text: "Produs în pre-lansare pentru streamerii TikTok LIVE: animații și alerte premium pentru cadouri, pachete pentru battle-uri și animații personalizate cu numele streamerului.",
    points: [
      "Dezvolt animațiile și alertele declanșate de cadourile din TikTok LIVE.",
      "Lucrez la redesign-ul complet: experiență, magazin, produs, coș, checkout, cont și LAB Points.",
    ],
  },
  {
    period: "2026 — prezent",
    role: "Web Developer",
    company: "Bucharest Gaming Week",
    url: "https://bucharestgamingweek.ro",
    text: "Festivalul anual de gaming și creatori din București: 10 ediții din 2018, sute de creatori și zeci de branduri partenere.",
    points: [
      "Am înlocuit site-ul WordPress cu o aplicație Next.js 16 complet custom, bilingvă (RO/EN).",
      "Page builder vizual cu 30 de blocuri, panou de administrare și import automat din WordPress.",
    ],
  },
  {
    period: "2026",
    role: "Web Developer freelance",
    company: "Agenții și creatori de conținut",
    text: "Site-uri pentru streameri români și pentru NEKO Marketing Agency, construite în Next.js și React.",
    points: [
      "davidenko.ro, borisake.ro, xslayder.pro — pagini oficiale cu link-uri și coduri de parteneriat.",
      "NEKO Marketing: site Next.js 16 + CMS Strapi 5 pe MySQL 8, editabil integral de client.",
    ],
  },
  {
    period: "2019 — prezent",
    role: "Founder & Software Engineer",
    company: "Octavian Tweaking",
    url: "https://octaviantweaking.com",
    text: "Suită de optimizare a performanței Windows pentru gameri, creatori și power users, plus site-ul și infrastructura produsului.",
    points: [
      "7 subsisteme: procesor și scheduler, timere și întreruperi, grafică și frame pacing, memorie, rețea, input, servicii.",
      "Fiecare modificare e validată cu PresentMon, CapFrameX, LatencyMon și WPA — una câte una, reversibil.",
      "Servere Linux și game hosting: PaperMC, tuning JVM și GC, izolarea instanțelor, protecție DDoS, backup-uri off-site.",
    ],
  },
];

export const recognition = [
  {
    kicker: "Locul 1",
    title: "In Extenso 2026",
    org: "Sesiunea de comunicări științifice a studenților · UAB, ediția a XXVI-a",
    text: "Lucrarea „S.C.A.N.” — platformă web de căutare, analiză și validare a articolelor științifice cu AI, NLP (TF-IDF, SimHash, MinHash) și căutare federată pe 21 de baze academice.",
    tags: ["React 18", "Node.js", "MySQL", "WebSocket", "GPT-4o-mini"],
  },
  {
    kicker: "Participant",
    title: "Hackathon Brașov 2026",
    org: "Echipă de 3",
    text: "ADS — Academic Document Synchronizer: editor pentru fișe de disciplină și planuri de învățământ, cu asistent AI și audit semantic al conținutului.",
    tags: ["TypeScript", "Monorepo", "GPT-4o"],
  },
  {
    kicker: "2024 — 2027",
    title: "Informatică (în limba engleză)",
    org: "Universitatea „1 Decembrie 1918” din Alba Iulia",
    text: "Studii de licență, 3 ani. În paralel am rescris sistemul de orar al universității în Next.js.",
    tags: ["Licență", "Computer Science"],
  },
];

export const skills = [
  { group: "Limbaje", items: ["TypeScript", "JavaScript", "C# / .NET", "C", "C++", "Python", "PowerShell", "Bash"] },
  { group: "Web", items: ["React", "Next.js", "Angular", "Node.js", "Express", "Bun", "Strapi", "Prisma", "PostgreSQL", "MySQL / MariaDB"] },
  { group: "Linux", items: ["Ubuntu", "Debian", "Rocky", "AlmaLinux", "Fedora", "Arch", "systemd", "LVM / RAID", "sysctl", "HestiaCP"] },
  { group: "DevOps", items: ["Docker / Compose", "Nginx / Apache", "Reverse proxy", "TLS (ACME)", "GitHub Actions", "Monitorizare", "Backup off-site", "AWS (în curs)"] },
  { group: "Securitate", items: ["Hardening SSH", "Least privilege", "SELinux / AppArmor", "nftables / UFW", "Fail2ban / CrowdSec", "WAF", "DDoS", "auditd", "OWASP"] },
  { group: "Game hosting", items: ["PaperMC", "JVM & GC tuning", "Izolare instanțe", "TPS / MSPT"] },
  { group: "Performanță Windows", items: ["Scheduler", "Timer resolution", "MSI / IRQ affinity", "Frame pacing", "PresentMon", "CapFrameX", "LatencyMon", "WPA"] },
  { group: "AI", items: ["Claude Code", "ChatGPT", "OpenAI API", "Automatizare"] },
];

export const projects: Project[] = [
  {
    slug: "octavian-tweaking",
    title: "Octavian Tweaking",
    category: "Produs propriu · Performanță Windows",
    period: "2019 — prezent",
    role: "Founder & Software Engineer",
    summary: "Suită de optimizare Windows, BIOS și rețea pentru gameri, creatori și power users.",
    description: [
      "Octavian Tweaking optimizează Windows, BIOS-ul și stiva de rețea cap-coadă, ca hardware-ul pe care îl ai deja să nu mai piardă cadre. Produsul are platforma Octavian Club, cu conturi, profile, documentație și feedback.",
      "Utilitarul acoperă 7 subsisteme: procesor și scheduler, timere și întreruperi (MSI, interrupt affinity), grafică și frame pacing, memorie, rețea, input și serviciile sistemului.",
      "Fiecare modificare e validată cu măsurători: frametimes cu PresentMon și CapFrameX, latență DPC/ISR cu LatencyMon și Windows Performance Analyzer. O singură schimbare o dată, fiecare reversibilă.",
    ],
    highlights: ["500+ PC-uri optimizate", "Rating 5.0 de la utilizatori", "7 subsisteme optimizate", "Activ din 2019"],
    stack: ["Next.js", "React", "C# / .NET", "PowerShell", "Windows internals", "Linux"],
    link: { label: "octaviantweaking.com", url: "https://octaviantweaking.com" },
    shots: "octaviantweaking",
    hue: "#ff7a1a",
    featured: true,
  },
  {
    slug: "bucharest-gaming-week",
    title: "Bucharest Gaming Week",
    category: "Platformă eveniment · Next.js + CMS propriu",
    period: "2026 — prezent",
    role: "Web Developer",
    summary: "Site-ul oficial al celui mai mare eveniment de gaming din România, rescris de la zero.",
    description: [
      "Am înlocuit vechiul site WordPress cu o aplicație Next.js 16 complet custom, cu panou de administrare propriu. Site-ul public e bilingv (RO/EN), animat, mobile-first, cu un logo interactiv din particule WebGL, intro, tranziții între pagini și cursor custom.",
      "Echipa festivalului construiește paginile dintr-un page builder vizual în stilul Elementor: 30 de blocuri, previzualizare live, ciorne, publicare și revizii. Din admin se editează conținutul, datele evenimentului, meniurile, tema (culori, fonturi), SEO, analytics și utilizatorii — fără cod.",
      "Toate articolele, paginile și partenerii au fost importați automat din WordPress, iar imaginile au fost descărcate local și convertite în WebP.",
    ],
    highlights: ["Ediția a 10-a · 21–22 noiembrie 2026, Romexpo", "Page builder cu 30 de blocuri", "Bilingv RO / EN", "Migrare automată din WordPress"],
    stack: ["Next.js 16", "React 19", "Tailwind 4", "MySQL 8", "Prisma 7", "GSAP", "three.js", "Tiptap"],
    link: { label: "bucharestgamingweek.ro", url: "https://bucharestgamingweek.ro" },
    shots: "bgw",
    hue: "#e2001a",
    featured: true,
  },
  {
    slug: "tikmotionlab",
    title: "TikMotionLab",
    category: "Produs SaaS · Pre-lansare",
    period: "Nov 2026 — prezent",
    role: "Software Developer",
    summary: "Animații și alerte premium pentru streamerii TikTok LIVE.",
    description: [
      "TikMotionLab oferă animații și alerte premium pentru TikTok LIVE: câte una pentru fiecare cadou, pachete pentru battle-uri și animații personalizate cu numele streamerului.",
      "Dezvolt platforma în faza de pre-lansare și lucrez la redesign-ul complet: experiența principală, magazinul, pagina de produs, coșul, checkout-ul, contul, comenzile Custom și programul LAB Points.",
    ],
    highlights: ["Alerte pentru fiecare cadou TikTok", "Pachete pentru battle-uri", "Redesign complet în lucru"],
    stack: ["Next.js", "TypeScript", "Animații", "E-commerce"],
    link: { label: "tikmotionlab.com", url: "https://tikmotionlab.com" },
    shots: "tikmotionlab",
    hue: "#b44bff",
    featured: true,
  },
  {
    slug: "orar-uab",
    title: "Orar UAB",
    category: "Platformă universitară",
    period: "2026",
    role: "Full-stack Developer",
    summary: "Sistemul de orar al Universității „1 Decembrie 1918” din Alba Iulia, rescris din PHP în Next.js.",
    description: [
      "Am rescris aplicația de orar a universității din PHP în Next.js 16. Lucrează direct pe baza de date MySQL existentă, deci a înlocuit aplicația veche fără migrarea datelor.",
      "Studenții își văd orarul grupei, îl salvează, îl exportă în calendar (.ics) și îl tipăresc. Cadrele didactice își gestionează orarul personal: ore, săli, suprapuneri, ore cuplate, săptămâni pare/impare. Administratorii gestionează utilizatori, facultăți, specializări, discipline, săli, permisiuni și calendarul academic.",
      "Interogări parametrizate (fără SQL injection), sesiuni JWT în cookie httpOnly, parole bcrypt, plus documentație de deploy pentru Linux (systemd), Docker și Windows Server.",
    ],
    highlights: ["Înlocuiește aplicația PHP fără migrare de date", "Roluri: studenți, profesori, administratori", "Export iCalendar"],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "MySQL", "mysql2", "JWT (jose)", "Docker"],
    hue: "#3b82f6",
  },
  {
    slug: "neko-marketing",
    title: "NEKO Marketing",
    category: "Site de agenție + CMS",
    period: "2026",
    role: "Full-stack Developer",
    summary: "Site și CMS pentru NEKO Marketing Agency: fiecare pagină se construiește din 21 de tipuri de secțiuni.",
    description: [
      "Site-ul agenției NEKO Marketing (Ostratu, Ilfov) are două părți: un front-end Next.js 16 și un CMS Strapi 5 pe MySQL 8, unde agenția editează tot fără cod.",
      "Paginile se construiesc din 21 de tipuri de secțiuni. Agenția gestionează servicii, studii de caz, profile de creatori cu media kit, echipă, testimoniale video 9:16, cereri de ofertă cu status (nou, contactat, apel, ofertă, câștigat, pierdut), redirecționări și chiar tema site-ului: culori, fonturi, colțuri, animații, glow și film grain.",
      "La fiecare salvare în CMS, site-ul se revalidează în câteva secunde. Totul se publică într-o singură aplicație Node.js, cu site-ul la / și adminul la /crm.",
    ],
    highlights: ["21 tipuri de secțiuni", "Tema editabilă din CMS", "CRM pentru cereri de ofertă"],
    stack: ["Next.js 16", "Strapi 5", "MySQL 8", "TypeScript", "REST API"],
    hue: "#ff4fd8",
  },
  {
    slug: "helium-drm-fixer",
    title: "Helium DRM Fixer",
    category: "Open-source · CLI + GUI",
    period: "Oct 2026",
    role: "Autor",
    summary: "Activează Widevine DRM în browserul Helium dintr-o comandă sau un click.",
    description: [
      "Găsește sau descarcă Widevine, îl instalează, verifică rezultatul chiar în Helium și îl ține actualizat. Are interfață CLI și GUI, 8 limbi și rulează pe 3 sisteme de operare.",
      "Pipeline complet în GitHub Actions: CI, teste end-to-end și release automat. E distribuit prin Scoop, iar pachetul a fost trimis în registrul Microsoft winget.",
    ],
    highlights: ["8 versiuni lansate", "227 de descărcări", "8 limbi · 3 sisteme de operare"],
    stack: ["TypeScript", "Bun", "PowerShell", "Bash", "GitHub Actions"],
    repo: { label: "github.com/OctavianAdv/helium-drm-fixer", url: "https://github.com/OctavianAdv/helium-drm-fixer" },
    hue: "#5eead4",
  },
  {
    slug: "linux-aegis",
    title: "Linux Aegis",
    category: "Tool DevOps · AI",
    period: "2026",
    role: "Autor",
    summary: "„Doctor AI” pentru servere Linux: diagnostichează, repară și optimizează VPS-uri și servere dedicate.",
    description: [
      "Linux Aegis scanează sănătatea sistemului (memorie, CPU, disc, procese), rețeaua (conectivitate, DNS, porturi, interfețe) și performanța (load, I/O, context switches) și detectează problemele specifice fiecărei distribuții.",
      "Analiza poate folosi un model AI local (Microsoft Phi-2), deci funcționează și offline. Siguranța e pe primul loc: dry-run implicit, execuție izolată, snapshot-uri ale configurațiilor și rollback automat.",
      "Optimizările acoperă swap și cache, CPU governor, I/O (noatime, scheduler) și bufferele TCP.",
    ],
    highlights: ["Model AI local, offline", "Dry-run + rollback automat", "Tuning memorie, CPU, I/O, TCP"],
    stack: ["Python", "Linux", "Phi-2", "CLI"],
    hue: "#22c55e",
  },
  {
    slug: "m1lator",
    title: "m1lator",
    category: "Open-source · Mod BlueStacks",
    period: "Oct 2026",
    role: "Autor",
    summary: "Mod pentru BlueStacks 4: temă glass, până la 1000 FPS, fără telemetrie și reclame.",
    description: [
      "Temă nouă cu efect de sticlă și 6 variante de culoare, până la 1000 FPS, latență mai mică, fără telemetrie și fără reclame.",
      "Instalare cu backup automat, auto-update din GitHub și un tool de diagnoză care detectează problemele de performanță.",
    ],
    highlights: ["Până la 1000 FPS", "6 teme de culoare", "Auto-update din GitHub"],
    stack: ["C#", "PowerShell", "HTML / CSS", "JavaScript"],
    repo: { label: "github.com/OctavianAdv/m1lator", url: "https://github.com/OctavianAdv/m1lator" },
    hue: "#8b6cff",
  },
  {
    slug: "xslayder",
    title: "xSlayder",
    category: "Site creator de conținut",
    period: "2026",
    role: "Web Developer",
    summary: "Site-ul oficial al lui xSlayder: 1,5M abonați YouTube, 499K pe TikTok.",
    description: [
      "Pagina oficială a creatorului xSlayder, cu toate canalele (TikTok, Instagram și trei canale YouTube), codul de parteneriat și cardurile partenerilor.",
    ],
    highlights: ["1,5M abonați YouTube", "499K urmăritori TikTok"],
    stack: ["Next.js", "React"],
    link: { label: "xslayder.pro", url: "https://xslayder.pro" },
    shots: "xslayder",
    hue: "#f5b324",
  },
  {
    slug: "davidenko",
    title: "Davidenko",
    category: "Site creator de conținut",
    period: "2026",
    role: "Web Developer",
    summary: "Site-ul streamerului Davidenko: 270K+ urmăritori și 7M+ like-uri pe TikTok.",
    description: [
      "Pagina oficială a streamerului Davidenko, cu link-urile spre YouTube, Kick, TikTok, Instagram și Discord, codul de parteneriat și cardurile partenerilor.",
    ],
    highlights: ["270K+ urmăritori TikTok", "7M+ like-uri"],
    stack: ["Next.js", "React"],
    link: { label: "davidenko.ro", url: "https://davidenko.ro" },
    shots: "davidenko",
    hue: "#8b7bff",
  },
  {
    slug: "borisake",
    title: "Borisake",
    category: "Site creator de conținut",
    period: "2026",
    role: "Web Developer",
    summary: "Site-ul lui Borisake — de la arhiva ATARI la producție live pentru ESL și Esports World Cup.",
    description: [
      "Pagina oficială a lui Borisake, variety streamer live pe Twitch, Kick, YouTube și TikTok: program de stream, contact pentru colaborări, Discord și parteneri.",
    ],
    highlights: ["Live de luni până vineri", "Twitch · Kick · YouTube · TikTok"],
    stack: ["Next.js", "React"],
    link: { label: "borisake.ro", url: "https://borisake.ro" },
    shots: "borisake",
    hue: "#ffb86b",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
