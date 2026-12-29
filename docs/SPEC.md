# Spesifikasi

## Desain
Flat pastel, membulat, ceria tapi tetap meyakinkan orang tua. Tanpa gradien dan bayangan berat.

| Token | Warna | Pakai untuk |
| --- | --- | --- |
| pink | #F462A6 | dekorasi, aksen |
| pink-strong | #B8336F | tombol dengan teks putih, link |
| blue | #9AB4DF | latar section/kartu |
| yellow | #D3D166 | latar kartu, label |
| cream | #F7FBE2 | latar halaman |
| ink | #464543 | teks dan garis |

Teks di atas blue, yellow, cream memakai ink. Jangan teks putih di atas pink, blue, atau yellow.
Font: judul bulat (mis. Fredoka), isi mudah dibaca (mis. Nunito), di-host sendiri.
Animasi ringan, hormati `prefers-reduced-motion`.
Logo: `src/assets/logo` (menyusul, pakai teks dulu).

## Urutan halaman
1. Header: logo, menu anchor, tombol Daftar Sekarang: saat dipencet diarahkan ke WhatsApp owner
2. Hero: slogan "making learning fun, and meaningful", "tentor datang ke rumah", area, foto, tombol Daftar Sekarang: saat dipencet diarahkan ke WhatsApp owner
3. Tentang Kami: keterangan tentang ayana smart class, di sebelah kiri terdapat logo ayana smart class yang agak besar
4. Our Services: berisi dua card yakni, Private 1-on-1, Private berkelompok (biasanya kakak adik)
5. Keunggulan: harga terjangkau, sisanya `ISI:`
6. Program unggulan (kartu besar): Menggambar & Mewarna, Calistung, Mapel SD-SMP, Program lain: Melukis, English for Children, Bahasa Arab, Mengaji
   - Harga "mulai dari" ada di setiap kartu (tidak ada section harga terpisah)
7. Asal Universitas para Tentor: berisi logo-logo Universitas Tutor
8. Siswa Ayana Smart Class: - Siswa Kami Berasal dari Berbagai Sekolah: berisi asal sekolah siswa yang sudah atau sedang berada di bawah bimbingan Ayana Smart Class
9. Cara daftar: chat admin, ceritakan kebutuhan anak, atur jadwal, tentor datang
10. Promo: tampil hanya jika aktif
11. Dokumentasi: galeri foto, bisa diperbesar (pakai `<dialog>`)
12. Testimoni
13. FAQ (accordion `<details>`): jadwal, ganti tentor, area, biaya, cara daftar
14. Penutup dan footer: ajakan chat, kontak, area, media sosial

Tidak ada: kurikulum, success stories PTN, profil "tutor muda", form, login, blog.

## Data (`src/data/`)
- `site.ts`: nama, slogan, nomor WA (format 62...), domain, area, media sosial
- `programs.ts`: nama, deskripsi, jenjang, harga, satuan, unggulan, gambar
- `promo.ts`: aktif, judul, deskripsi, tanggal berakhir (ISO)
- `testimonials.ts`, `faq.ts`, `gallery.ts`
Galeri harus sanggup banyak foto: tampilkan 8 dulu, sisanya lewat tombol "Lihat lagi", lazy load.

## Perilaku
- Satu fungsi pembuat link `https://wa.me/<nomor>?text=<pesan ter-encode>`.
  Tombol di kartu program menyebut nama program.
- Tombol WhatsApp melayang, tidak menutupi konten.
- Promo disembunyikan di browser jika tanggal berakhir sudah lewat.
- Harga coret hanya jika harga normalnya memang pernah berlaku.

## SEO dan performa
- Title dan description menyebut les privat, Surabaya, Sidoarjo. Satu H1.
- Open Graph, canonical, `sitemap.xml`, `robots.txt`.
- JSON-LD `EducationalOrganization` dengan areaServed; lewati field yang masih `ISI:`.
- Gambar lewat `astro:assets` (WebP/AVIF), alt text deskriptif.
- Lighthouse mobile minimal 90, kontras dan navigasi keyboard baik.

## Animasi
Gerakan halus dan ringan, mendukung kesan ceria tanpa mengganggu membaca.

- Hero: teks muncul bertahap (fade + naik 12px, 600ms), ilustrasi pelan mengambang (loop 6s, amplitudo kecil).
- Kartu program: naik sedikit dan membesar 2% saat hover atau disentuh; di HP cukup transisi tekan.
- Scroll reveal: section muncul saat masuk layar (fade + naik 16px), sekali saja, tidak berulang.
- Tombol WhatsApp: denyut pelan tiap 4 detik, berhenti saat hover.
- Galeri: transisi fade antar foto di lightbox, 250ms.
- FAQ: buka-tutup dengan transisi tinggi halus (150-200ms).
- Durasi 150-600ms, easing `ease-out`. Tidak ada animasi yang berputar terus menerus kecuali denyut tombol.
- Semua animasi dimatikan jika `prefers-reduced-motion: reduce`.
- Animasi hanya memakai `transform` dan `opacity` agar tetap ringan.

## Deploy
GitHub ke Cloudflare. Build `npm run build`, output `dist`.
