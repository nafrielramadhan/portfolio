# Portfolio

Portfolio pribadi dibangun dengan Next.js 15 (App Router), TypeScript, Tailwind CSS v4, dan Framer Motion.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Struktur

```
app/
  layout.tsx        → root layout, metadata
  page.tsx           → menyusun semua section
  globals.css         → design tokens (warna, font)
components/
  sections/           → hero, about, projects, contact
  ui/                 → nav, footer, status-line (elemen signature)
lib/
  data.ts             → SEMUA konten (nama, proyek, skill, kontak) — edit di sini
```

## Yang perlu kamu ubah dulu

1. **`lib/data.ts`** — ganti nama, role, tagline, email, social links, daftar proyek, dan stack teknologi.
2. **`app/layout.tsx`** — ganti judul & deskripsi di `metadata`.
3. **Favicon** — ganti `app/favicon.ico`.

## Menghubungkan Google Fonts (opsional)

Saat ini font pakai fallback sistem karena sandbox tidak punya akses ke Google Fonts. Untuk pakai font aslinya (Space Grotesk, Inter, JetBrains Mono) yang lebih presisi ke desain, tinggal:

```tsx
// app/layout.tsx
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], weight: ["500","600","700"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["400","500"] });

// tambahkan className di <body>:
// className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}
```

Lalu di `app/globals.css`, di dalam `@theme inline`, ganti:
```css
--font-display: var(--font-space-grotesk);
--font-sans: var(--font-inter);
--font-mono: var(--font-jetbrains-mono);
```

## Deploy

Paling gampang lewat [Vercel](https://vercel.com):
1. Push project ini ke GitHub.
2. Import repo di Vercel.
3. Deploy — otomatis terdeteksi sebagai project Next.js.
