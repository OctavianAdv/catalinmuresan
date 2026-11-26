# Mureșan Cătălin — CV & portofoliu

Site personal bilingv (RO / EN) cu panou de administrare, construit cu **Next.js 16**, **React 19**, **TypeScript** și **MySQL**.

- `/ro`, `/en` — site-ul public
- `/ro/proiecte/<slug>` — studiile de caz
- `/admin` — proiecte (RO/EN, imagini, ordine, publicat/recomandat) și mesajele din formularul de contact

## Pornire locală

```bash
npm install
cp .env.example .env        # completează DB_*, ADMIN_USER, AUTH_SECRET
npm run hash-password -- "parola-ta-lunga"   # copiază rezultatul în .env
npm run db:migrate          # creează tabelele și proiectele inițiale
npm run dev                 # http://localhost:3000
```

Fără MySQL configurat, site-ul afișează proiectele din `data/seed-projects.json`, iar adminul e doar în mod citire.

## Publicare

```bash
npm run deploy
```

Comanda construiește folderul **`deploy/`**, cu tot ce trebuie pe server: aplicația Node.js, imaginile, schema MySQL și scripturile. Urcă folderul și urmează pașii din `deploy/DEPLOY.md`. Pe scurt: `.env`, apoi `npm run db:migrate`, apoi `npm start` (sau `app.js` ca fișier de pornire în panoul de hosting), plus un reverse proxy cu HTTPS.

Cerințe pe server: Node.js 20.12+ și MySQL 5.7+ / 8 (sau MariaDB 10.4+).

## Variabile `.env`

| Variabilă | Rol |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | conexiunea MySQL |
| `ADMIN_USER`, `ADMIN_PASSWORD_HASH` | contul de admin (hash bcrypt, din `npm run hash-password`) |
| `AUTH_SECRET` | cheia sesiunilor, minim 32 de caractere |
| `SITE_URL` | domeniul final, pentru link-urile de preview |
| `UPLOAD_DIR` | unde se salvează imaginile încărcate din admin (implicit `./uploads`) |
| `SMTP_*`, `CONTACT_TO` | opțional: email la fiecare mesaj nou |

## Unde se modifică conținutul

- **Proiecte:** din `/admin`. Datele de pornire sunt în `data/seed-projects.json`.
- **Texte fixe** (profil, experiență, premii, competențe, cifre): `src/lib/i18n.ts`.
- **Stiluri:** `src/app/globals.css`. Accentul e `--accent: #ff7a1a`.

## Design

Sistemul „fișă tehnică”: fundal grafit, un singur accent portocaliu, fontul **Geist** pentru text și **Geist Mono** pentru etichete și cifre. Pagina folosește o grilă cu linii subțiri vizibile și secțiuni numerotate. Animațiile sunt discrete: titlul apare rând cu rând, liniile se desenează la scroll, cifrele numără, iar previzualizările trec una în alta.

## Structură

```
src/app/(site)/[lang]/     site-ul public (acasă, proiecte, 404)
src/app/(admin)/admin/     login, proiecte, mesaje
src/app/media/             servește imaginile încărcate
src/actions/               formular de contact + acțiunile din admin
src/lib/                   MySQL, autentificare, upload, email, texte
db/schema.sql              tabelele MySQL
data/seed-projects.json    proiectele inițiale
scripts/                   migrare, hash parolă, asamblare deploy/
```
