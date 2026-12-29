# Progres

## Selesai
- Fondasi Astro statis, TypeScript, dan Tailwind CSS v4 melalui plugin Vite.
- Token warna sesuai spesifikasi serta font Fredoka dan Nunito yang di-host sendiri.
- Layout dasar berbahasa Indonesia, gaya global, dan dukungan reduced motion.
- Enam berkas data dengan placeholder `ISI:`; promo dinonaktifkan secara default.
- Fase 2 (bagian atas):
  - Fungsi pembuat link WhatsApp di `src/utils/whatsapp.ts` (`createWhatsAppLink`, mengembalikan `null` jika nomor masih `ISI:` atau tidak berformat `62...`).
  - Komponen `Header.astro`, `Hero.astro`, `Programs.astro` (Program unggulan & Program lain beserta harga "Mulai dari" dan tombol WA yang menyebut nama program), serta `WhatsAppBar.astro` (bar bawah agar tidak menutupi konten).
  - Konten bagian atas dan program disimpan di `src/data/site.ts` dan `src/data/programs.ts`.
  - Verifikasi visual di lebar 360px (Firefox headless) untuk bagian atas, `#program-unggulan`, dan `#program-lain`: tidak ada overflow horizontal, tipografi dan kontras sesuai spesifikasi.
- Fase 3 (bagian bawah):
  - Komponen `Benefits.astro` (Harga terjangkau + 3 slot `ISI:`), `RegistrationSteps.astro` (4 langkah: chat admin, ceritakan kebutuhan anak, atur jadwal, tentor datang), dan `Promo.astro` (tampil hanya jika `active: true`, otomatis disembunyikan di browser jika `endDate` ISO sudah lewat).
  - Komponen `Gallery.astro` (placeholder blok warna pastel tanpa gambar internet, tampil 8 dulu dengan tombol "Lihat lagi" untuk data > 8, modal perbesaran memakai `<dialog>`), `Testimonials.astro`, `FAQ.astro` (accordion `<details>` dengan 5 topik: jadwal, ganti tentor, area, biaya, cara daftar), `ClosingCTA.astro`, dan `Footer.astro`.
  - Konten seluruh section disimpan di `src/data/site.ts`, `src/data/promo.ts`, `src/data/gallery.ts`, `src/data/testimonials.ts`, dan `src/data/faq.ts`.
  - Urutan section di `src/pages/index.astro` sudah lengkap sesuai `docs/SPEC.md`.
  - Navigasi anchor di `Header` diperbarui lewat `src/data/site.ts` (menambahkan `Cara daftar` dan `FAQ`).
  - Verifikasi visual di lebar 360px (Firefox headless) untuk `#keunggulan`, `#dokumentasi`, `#faq`, `#penutup`, dan footer: rapi tanpa overflow horizontal, kontras teks baik.
- Fase 3b (animasi):
  - Aturan CSS animasi di `src/styles/global.css` hanya memakai `transform` dan `opacity`, tanpa library tambahan.
  - Hero: teks muncul bertahap (fade + naik 12px, 600ms `ease-out`) dan ilustrasi mengambang pelan (loop 6s, amplitudo -6px).
  - Kartu program: naik sedikit dan membesar 2% saat hover (desktop), serta transisi tekan `scale(0.98)` saat aktif/disentuh.
  - Scroll reveal: satu script `IntersectionObserver` kecil di `src/layouts/BaseLayout.astro` untuk section dengan `data-reveal` (fade + naik 16px, 500ms `ease-out`, sekali saja).
  - Tombol WhatsApp (`WhatsAppBar.astro`): denyut pelan tiap 4 detik yang berhenti saat hover/fokus.
  - Galeri (`Gallery.astro`): transisi fade 250ms pada lightbox `<dialog>` dan isi foto saat dibuka/berganti.
  - FAQ (`FAQ.astro`): transisi buka-tutup halus 180ms (`opacity` & `transform`) serta rotasi ikon `+`.
  - Semua animasi dimatikan lewat `@media (prefers-reduced-motion: reduce)` dan script scroll reveal dilewati bila pengguna mengaktifkannya.
- Fase 4 (pembaruan urutan `docs/SPEC.md` & revisi FAQ):
  - Menambah dependency `motion` (animasi Vanilla JS untuk FAQ) dan `@tailwindcss/typography` (`@plugin '@tailwindcss/typography'` di `src/styles/global.css`).
  - Memperbarui tombol Header dan Hero menjadi tombol **Daftar Sekarang** dengan highlight kontras (`bg-pink-strong text-white` + `ring-2 ring-yellow ring-offset-2 ring-offset-cream`) agar tetap langsung terlihat meski nomor WA masih `ISI:`.
  - Menambahkan 4 section baru sesuai urutan `docs/SPEC.md` dengan konten di `src/data/site.ts` (placeholder `ISI:`):
    - `About.astro` (`#tentang-kami`, logo agak besar di sebelah kiri & keterangan Ayana Smart Class).
    - `Services.astro` (`#layanan`, 2 kartu: Private 1-on-1 dan Private berkelompok / biasanya kakak adik).
    - `TutorUniversities.astro` (`#universitas-tentor`, latar `bg-cream`, menampilkan logo `ITS.png`, `Unair.png`, `Unesa.png` dari `src/images/univ/` lewat `astro:assets` tanpa teks di bawah logo).
    - `StudentSchools.astro` (`#sekolah-siswa`, "Siswa Kami Berasal dari Berbagai Sekolah").
  - Menyusun ulang urutan section di `src/pages/index.astro` (`Keunggulan` sebelum `Program`, diikuti `Asal Universitas para Tentor`, `Siswa Ayana Smart Class`, dst.).
  - Membuat komponen `src/components/FaqItem.astro` menggunakan `animate` dari `motion` (event `astro:page-load`, tinggi `0` ↔ `scrollHeight`, `opacity`, rotasi ikon panah, hormati `prefers-reduced-motion`) dengan slot jawaban dibungkus `prose prose-sm max-w-none`, lalu memperbarui `src/components/FAQ.astro`.
  - Menghapus aturan CSS accordion `<details>` lama dari `src/styles/global.css`.
- Build statis berhasil dengan `ASTRO_TELEMETRY_DISABLED=1 npm run build` (1 halaman, `dist/`).

## Belum
- Pengisian data asli (`ISI:`) termasuk nomor WhatsApp, harga, deskripsi program, jenjang, keterangan Tentang Kami, deskripsi Our Services, logo & nama universitas tentor, daftar sekolah siswa, keunggulan tambahan, testimoni, jawaban FAQ, media sosial, dan foto asli.
- SEO lengkap (Open Graph, canonical, `sitemap.xml`, `robots.txt`, JSON-LD `EducationalOrganization`) dan deployment GitHub ke Cloudflare.
- Pengujian tampilan `WhatsAppBar.astro`, `Promo.astro` saat aktif/kedaluwarsa, serta tombol "Lihat lagi" & modal `<dialog>` galeri dengan banyak foto.

## Masalah
- Build di sandbox memerlukan `ASTRO_TELEMETRY_DISABLED=1` karena direktori konfigurasi Astro di home tidak dapat ditulis.
- `npm audit` melaporkan 7 kerentanan transitif (5 moderate, 2 high) melalui Astro/SVGO; perbaikan otomatis yang ditawarkan menurunkan Astro ke versi mayor sebelumnya.

## Langkah berikutnya
- Lanjutkan Fase 3 (section lanjutan sesuai `docs/SPEC.md`) atau isi data asli di `src/data/` jika sudah tersedia.
- Pantau pembaruan dependency transitif Astro dan jalankan kembali `npm audit`.
