# alskar-blocks-editor

Library npm `@alskar/blocks-editor`: kumpulan **custom blocks + custom fields untuk Puck editor** (`@puckeditor/core`).
Ini **bukan aplikasi** — tidak ada dev server, route, atau halaman. Semua output adalah komponen React yang di-*consume*
oleh project lain (terutama `../alskarwebxpress` lewat `"@alskar/blocks-editor": "file:../alskareditor"`).

## Perintah

```bash
npx tsc --noEmit      # = npm run typecheck, harus bersih sebelum selesai
npm run build         # = tsup, menghasilkan dist/ (CJS + ESM + .d.ts + sourcemap)
npm run dev           # tsup --watch
```

- `dist/` **di-commit** karena host memakai dependency `file:` yang resolve ke `dist/`. Setelah mengubah `src/`,
  jalankan `npm run build` — kalau tidak, perubahan tidak terlihat di aplikasi host.
- `.npmrc` berisi `legacy-peer-deps=true` agar React tidak ter-install sebagai peer di repo library. Jangan hapus.

## Peta arsitektur

```
src/
  index.ts            # entry publik: puckConfig, initialPuckData, types, components, UI, fields
  config.tsx          # puckConfig: categories + registry komponen (daftarkan blok DI SINI)
  types.ts            # semua Props per blok + PuckComponentProps (mapping nama blok -> props)
  initial-data.ts     # data starter Puck
  responsive.ts       # sistem nilai per-device: ResponsiveNumber, cascade, breakpoint, CSS builder
  utils.ts            # cn(), isLightColor(), sanitizer URL/warna (anti-XSS)
  components/         # 1 file per blok (blok besar boleh folder, lihat "Sistem nilai responsif"); index.ts me-re-export semuanya
  fields/             # factory custom field (color, image, slider, maps, responsive-slider)
  ui/                 # primitif shadcn-style (button, input, slider, tabs, accordion, carousel)
```

Registry `puckConfig` saat ini berisi 14 implementasi unik + 4 alias:

| Kategori | Komponen |
| --- | --- |
| `layout` | Container, Columns, Spacer, Divider |
| `typography` | Heading, RichText |
| `media` | Image, Video |
| `elements` | Button, Accordion, List, Tabs, GoogleMaps, Carousel |

Alias backward-compat (menunjuk implementasi yang sama): `ButtonBlock`, `CarouselBlock`, `Carousel1`, `Carousel2`.

## Anatomi satu blok

Semua blok adalah `ComponentConfig<XxxProps>` di `src/components/<nama>.tsx`:

- `label` — nama di drawer Puck.
- `fields` — schema panel properti. Gunakan `resolveFields` untuk field kondisional
  (contoh: Container menyembunyikan field flex saat `display: 'block'`).
- `renderFields` — layout panel custom: **selalu 3 `FieldTab`** (`Content` / `Style` / `Advanced`) + `FieldGroup`
  untuk sub-bagian. Jangan biarkan Puck memakai layout default.
- `defaultProps` — wajib lengkap, dipakai saat blok baru di-drop.
- `render` — React murni + class Tailwind. Tidak boleh menyentuh DOM global atau state host.

Blok layout memakai `DropZone` untuk nested block:
- `Container` → `zone="default"`, mode `full-bleed` (section) atau `contained` (card), grid 1–12 kolom responsif,
  padding/margin per-sisi, background image/overlay/gradient, min-height, z-index, visibility.
- `Columns` → `zone="column-1..4"` dengan `disallow={['Hero', 'Columns']}`.

Custom field adalah **factory** (`createXxxField(options): CustomField`) di `src/fields/`:
`createColorPickerField`, `createImageUploadField` (hanya paste URL, bukan upload file), `createSliderField`,
`createMapsLocationField` (parser koordinat / share link Google Maps).

## Konvensi wajib

1. **Styling hanya lewat Tailwind utility + token host.** Library **tidak mengirim CSS**.
   Host men-scan class dengan `@source '../../node_modules/@alskar/blocks-editor/dist'`.
   Gunakan token: `bg-background`, `text-foreground`, `bg-primary`, `border-border`, `text-muted-foreground`, `prose`, dst.
   Jangan hardcode warna brand baru, jangan tambah file CSS, jangan `style` global.
2. **Gabung class dengan `cn()`** (`clsx` + `tailwind-merge`) supaya override tidak konflik. Hindari template string class.
3. **Sanitasi semua input user** sebelum masuk `href`/`src`/CSS: `normalizeLinkHref`, `sanitizeMediaUrl`,
   `sanitizeCssUrl`, `isSafeColor`/`safeColorOr` dari `src/utils.ts`. Data Puck bisa dirender di luar React (SSR),
   jadi sanitasi di sumber, bukan hanya di event handler.
4. **Responsif mobile-first** (aturan penulisan class — wajib):
   - **HP (mobile)**: tulis class dasar **tanpa prefix**. **Dilarang** membungkus style mobile
     dengan `sm:` — `sm:` baru aktif ≥640px, jadi `sm:text-center` **tidak bereaksi di HP**.
     ❌ Salah: `<div class="sm:text-center">` · ✅ Benar: `<div class="text-center">`
   - **Layar lebih besar**: baru gunakan prefix ukuran. Pemetaan device project ini
     (sinkron dengan device switcher editor 375/768/1280 dan `BREAKPOINTS` di `src/responsive.ts`):
     base = HP (<768px) → `md:` = tablet (≥768px) → `xl:` = desktop (≥1280px).
     Contoh pola: `text-center md:text-left xl:text-right`.
   - Prefix `sm:`/`lg:` hanya boleh dipakai sebagai tier perantara di antara base dan `md:`/`xl:`
     (mis. `px-4 sm:px-6 md:px-8`), **bukan** untuk style khusus mobile.
5. **Aksesibilitas**: beri `alt`, `aria-*`, `role` bila relevan; `aria-hidden` untuk elemen dekoratif.
6. **Jangan edit `dist/` manual** — selalu hasil `npm run build`.
7. Teks UI/label blok boleh Bahasa Indonesia atau Inggris, tapi **dalam satu blok harus konsisten**.

## Sistem nilai responsif per-device

Nilai style bisa dibedakan per device (Elementor-style). Bentuk data (`src/responsive.ts`):

```ts
type ResponsiveNumber = number | { desktop?: number; tablet?: number; mobile?: number }
```

- **Angka polos** = berlaku semua device (bentuk compact, aman untuk data lama).
- **Cascade**: mobile ← tablet ← desktop — device tanpa nilai eksplisit mewarisi device di atasnya.
- **Breakpoints** (sinkron dengan device switcher editor 375/768/1280):
  base = HP (<768px) → `md:` = tablet (768–1279px) → `xl:` = desktop (≥1280px).

Cara menerapkan pada prop baru:

1. **Field slider** — pakai `createResponsiveSliderField({ label, min, max, step, unit, fallback })`
   dari `src/fields/responsive-slider-field.tsx`: otomatis 3 icon device di label + indikator
   inherit + tombol reset per device. Referensi: `Spacer.heightPx`, Container
   (Columns, Content Width, Min Height, Padding/Margin per-side).
2. **Nilai terkuantisasi** (mis. kolom 1–12) — tetap class Tailwind **literal** via
   `responsiveGridColsClass()`. Class dinamis seperti `` `md:grid-cols-${n}` `` TIDAK akan
   ter-scan Tailwind host (`@source` men-scan `dist/` yang berisi literal saja).
3. **Nilai px bebas** — render `<style>` per-instance:
   - Kumpulkan deklarasi `{ property, values, format }` → `buildResponsiveBlockCss(instanceClass, declarations)`
     (satu blok CSS per elemen; tier rule di-skip bila nilai antar device sama).
   - Nama instance class dari `toInstanceClass(prefix, props.id, seed)` — deterministic (aman SSR/hydration).
   - Semua nilai wajib melewati `clampCssNumber` sebelum masuk string CSS (anti-inject).
   - **Jangan campur** inline style dan class CSS untuk properti yang sama — inline selalu menang
     atas media query. Kalau satu prop dalam satu family (mis. padding) responsif, seluruh family
     pindah ke class CSS.
   - Referensi implementasi: `src/components/container/responsive-style.ts` dan `Spacer`.
4. Tipe prop di `src/types.ts` ditulis `ResponsiveNumber` (+ komentar perilaku), lalu diekspor
   dari `src/index.ts` bersama helper `responsive.ts`.

**Struktur folder blok besar**: jika satu file blok terlalu panjang, pecah jadi folder
`src/components/<nama>/` dengan pola Container: `index.tsx` (deklarasi config), `fields.ts`,
`resolve-fields.ts`, `helpers.ts` (map class literal), `render.tsx`, plus file khusus bila perlu
(mis. `responsive-style.ts`). Re-export di `src/components/index.ts` tidak berubah
(`from './container'` tetap resolve ke folder).

## Menambah blok baru (checklist)

1. `src/types.ts` → tambah `XxxProps` **dan** entri di `PuckComponentProps`.
2. `src/components/xxx.tsx` → buat `ComponentConfig<XxxProps>` (fields, renderFields 3 tab, defaultProps, render).
3. `src/components/index.ts` → `export { Xxx } from './xxx'`.
4. `src/config.tsx` → tambahkan ke `components` **dan** ke salah satu `categories`.
5. Kalau butuh input khusus (icon, link, dsb.) → buat factory di `src/fields/` dan export dari `src/index.ts`.
6. `npx tsc --noEmit` → `npm run build`.
7. Update `docs/BLOCKS.md` bila ada (katalog blok).

Jangan daftarkan alias baru ke `categories`; alias hanya untuk kompatibilitas data lama.

## Verifikasi sebelum selesai

- `npx tsc --noEmit` bersih (strict mode, `noEmit`).
- `npm run build` sukses dan `dist/index.js` + `dist/index.d.ts` ter-update.
- Cek cepat bahwa class baru benar-benar ter-scan host: class harus literal (tidak dirangkai dinamis).

## Known issues / gotcha

- `initial-data.ts` masih memakai `type: 'Hero'` dan `'CTASection'` yang **tidak terdaftar** di `puckConfig`.
  Host memakai `initialPuckData` sebagai fallback halaman kosong → berisiko blok tak dikenal.
- `package.json` mengekspor `./styles.css` → `./dist/styles.css`, tetapi file itu **tidak ada**. Jangan pakai
  import tersebut; styling disediakan host.
- `tsup.config.ts` memakai `clean: false` → artefak lama menumpuk di `dist/`. Hapus `dist/` manual bila perlu build bersih.
- `lucide-react`, `embla-carousel-react`, dan `radix-ui` di-`noExternal` (di-bundle), padahal `lucide-react` juga
  peerDependency → berpotensi dobel dengan host.
- `ContainerProps` masih menyimpan prop mati: `gap` dan `borderRadius` (preset) tidak punya field; yang dipakai
  `gapPx` dan `borderRadiusPx`.
- `disallow={['Hero']}` di Container/Columns merujuk komponen yang tidak ada (sisa config lama).
- Campuran util gradient Tailwind v4 (`bg-linear-to-*`) dan v3 (`bg-gradient-to-*`); untuk kode baru pakai `bg-linear-*`.
- `Columns` memetakan `maxWidth: '6xl'` ke `max-w-7xl` (label "Standard"); disengaja, tapi mudah tertukar.

## Konsumen

- `../alskarwebxpress` — memakai `puckConfig` + `initialPuckData` dari package ini
  (`inertia/pages/application/editor.tsx`, `inertia/components/puck_renderer.tsx`);
  `inertia/css/app.css` men-scan `node_modules/@alskar/blocks-editor/dist`.
- `../nexoraindustriesglobal` — punya salinan lokal blok yang sama di `inertia/puck/` (tidak memakai package ini).
- Host `alskarwebxpress` juga masih punya `inertia/puck.config.tsx` versi lama (tidak dipakai untuk editor);
  sumber kebenaran blok ada di repo ini.
