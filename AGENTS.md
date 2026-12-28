# Ayana Smart Class: aturan proyek

Landing page statis untuk les privat TK-SMP (tentor datang ke rumah, Surabaya & Sidoarjo).
Tujuan: orang tua chat admin lewat WhatsApp.

## Sebelum bekerja
1. Baca `docs/PROGRESS.md` (buat jika belum ada).
2. Baca bagian `docs/SPEC.md` yang relevan dengan tugas saja.

## Stack
Astro (stabil terbaru), Tailwind CSS v4 lewat `@tailwindcss/vite`, TypeScript, JavaScript seminimal mungkin.
Output statis. Tanpa React/Vue, tanpa library UI, tanpa analytics.

## Aturan
- Kerjakan hanya fase yang diminta, lalu berhenti.
- Semua konten ada di `src/data/`, jangan hardcode di komponen.
- Data yang belum ada ditulis `ISI: <keterangan>`. Jangan mengarang harga, testimoni, angka, atau nomor.
- Mobile first. Bahasa Indonesia, sapaan "Ayah Bunda".
- Jangan menambah dependency tanpa menjelaskan alasannya.
- Jangan menulis ulang file yang sudah benar.
- Di akhir tugas: jalankan `npm run build`, perbaiki error, perbarui `docs/PROGRESS.md`
  (selesai, belum, masalah, langkah berikutnya), lalu beri ringkasan singkat.
- Animasi mengikuti bagian "Animasi" di docs/SPEC.md. Jangan menambah animasi lain.
- Gunakan transform dan opacity saja. Wajib hormati prefers-reduced-motion.
