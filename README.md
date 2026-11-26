# Mureșan Cătălin — CV & portofoliu

Site personal construit cu **Next.js 16**, **React 19** și **TypeScript**. Se exportă static, deci merge pe orice hosting (HestiaCP, cPanel, Nginx, Apache) fără Node.js pe server și fără bază de date.

## Comenzi

```bash
npm install        # o singură dată
npm run dev        # dezvoltare: http://localhost:3000
npm run build      # generează site-ul final în folderul out/
npm run deploy     # build + verificare: arată câte fișiere trebuie urcate
npm start          # previzualizează local folderul out/
```

## Publicare pe server

1. `npm run deploy`
2. Urcă **tot conținutul** folderului `out/` în rădăcina domeniului (ex. `public_html/`).

Pentru link-uri corecte în preview-urile de pe social media, construiește cu domeniul final:

```bash
SITE_URL=https://domeniul-tau.ro npm run build
```

## Unde modific conținutul

Tot textul e în [`src/data/site.ts`](src/data/site.ts): profil, metrici, experiență, premii, competențe și proiecte.

**Proiect nou:** copiază un obiect din lista `projects`, schimbă `slug` (unic, fără spații) și textele. Capturile de ecran se pun în `public/projects/<folder>/`:

| Fișier | Ce este |
|---|---|
| `desktop.jpg` | captura principală, 1440×900 |
| `2.jpg`, `3.jpg` | secțiuni mai jos din pagină (galerie) |
| `m.jpg` | captura de pe telefon, 390×844 |

Apoi scrie numele folderului la `shots`. Fără `shots`, proiectul primește un vizual generat automat. Cu `featured: true`, proiectul apare ca studiu de caz mare pe prima pagină.

## Paleta „Ember & Ion”

Extrasă din culorile platformelor la care am lucrat:

| Culoare | Hex | Vine din |
|---|---|---|
| Ember | `#ff6a2b` | Octavian Tweaking, Bucharest Gaming Week, xSlayder |
| Flare | `#ffb547` | xSlayder, Borisake |
| Neon | `#ff4fd8` | TikMotionLab |
| Ion | `#8b6cff` | TikMotionLab, Davidenko |
| Signal | `#5eead4` | liniile teal din Octavian Tweaking, status |
| Ink | `#0b0a10` | fundalurile închise comune tuturor |

Gradientul semnătură trece de la cald (gaming, performanță) la rece (creatori, live), adică exact zonele în care lucrez.

## Structură

```
src/app/                  pagini (acasă, /proiecte/[slug], 404)
src/components/           header, efecte, liste, machete browser/telefon
src/data/site.ts          tot conținutul
public/projects/          capturile de ecran ale proiectelor
scripts/pack.mjs          verificarea de după build
```
