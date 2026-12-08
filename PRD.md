# PRD.md — Portofolio UI/UX Kevin De Rafael

> v1.5 · 2026-12-08 · Pemilik: Kevin De Rafael Rio Aryanto
> Situs portofolio desain web UI/UX untuk klien freelance (order masuk lewat rekan desainer grafis). Terpisah dari portofolio AI Engineer.

---

## 1. Tujuan

1. Dalam **8 detik pertama**, klien paham: *siapa Kevin, apa yang ia kerjakan (desain web UI/UX yang sampai live), dan kenapa layak dihubungi.*
2. Menunjukkan **cara berpikir**, bukan hanya hasil: setiap proyek memperlihatkan masalah → keputusan → hasil terukur.
3. Memberi kesan **kreatif dan matang secara teknis** lewat satu pengalaman 3D interaktif yang punya makna, tanpa mengorbankan kecepatan dan aksesibilitas.
4. Satu ajakan utama: **hubungi lewat email**.

## 2. Audiens

| Siapa | Yang dicari | Konsekuensi desain |
|---|---|---|
| Pemilik usaha / UMKM (klien akhir) | Contoh hasil yang bisa dibuka, kesan profesional, cara menghubungi | Screenshot besar, tombol live demo, kontak email selalu mudah dijangkau |
| Rekan desainer grafis (perantara) | Link yang bisa langsung diteruskan ke klien | Satu URL rapi, cepat dibuka di HP, bahasa Indonesia |

Mayoritas dibuka dari **HP** (link dari WhatsApp) → desain mobile-first.

## 3. Identitas

- Nama tampilan: **Kevin De Rafael**. Nama lengkap hanya di bagian Tentang.
- Peran: **Desainer UI/UX** (yang juga membangun desainnya sampai live).
- Bahasa: **Indonesia** saja; istilah teknis tetap bahasa Inggris (UI/UX design, web development, design system, components, Performance, Accessibility, dll.; aturan lengkap DESIGN.md §12).
- Jasa dan harga: **tidak ditampilkan** di versi ini.

## 4. Halaman

| URL | Isi |
|---|---|
| `/` | Beranda (lihat §5) |
| `/karya/wastu-bali/` | Halaman proyek Wastu Bali |
| `/karya/arkana/` | Halaman proyek ARKANA |
| `/404.html` | Halaman tidak ditemukan, tetap bergaya situs |

## 5. Beranda (urutan section)

1. **Hero "Dek karya 3D"** (latar tinta): nama, peran, satu kalimat posisi ("Lulusan Teknik Informatika yang berfokus pada UI/UX design dan web development, …"; kata kunci disorot mentega), tombol "Lihat karya" + "Hubungi saya". Di sampingnya dek berisi 4 layar karya asli (Wastu Bali dan ARKANA) dalam ruang 3D CSS, tiap kartu link ke proyeknya (DESIGN.md §7).
2. **Karya**: 2 kartu proyek besar bertumpuk (Wastu Bali, lalu ARKANA) dengan gambar, judul, label jenis proyek, satu kalimat hasil. Tanpa nomor urut di kartu. Kartu dek hero mendarat menjadi gambar kartu ini (desktop).
3. **Cara saya bekerja**: 4 langkah (Audit → Design System → Build → Testing), masing-masing 1–2 kalimat, tiap langkah dengan artefak asli Wastu Bali (temuan audit, palet, slider sebelum/sesudah, skor Lighthouse).
4. **Tentang**: dua foto (dek kecil), dua paragraf singkat (latar pendidikan; kerja tim di organisasi kampus), tools yang dipakai.
5. **Kontak**: ajakan besar "Ayo bikin websitemu." + tombol "Kirim email" dan "Salin email".
6. **Footer**: © 2026, link ke portofolio AI Engineer (https://kevinderafael.vercel.app), kredit font/ikon.

## 6. Halaman proyek (template sama untuk keduanya)

Gaya gelap yang sama dengan beranda (DESIGN.md §8); H1 nama proyek dalam Anybody.

1. **Header**: H1, label jenis proyek, baris meta (peran · tools · 2026), mockup laptop + HP besar.
2. **Ringkasan**: masalah → solusi → hasil (2–3 kalimat + 3 angka besar yang menghitung naik).
3. **Konteks**: Wastu Bali = slider sebelum/sesudah + tabel audit singkat; ARKANA = brief perusahaan fiktif + audiens dari PRD-nya.
4. **Proses**: 4–5 langkah, masing-masing dengan screen; workflow AI disebut jujur (Claude untuk arahan & review, Claude Code untuk eksekusi).
5. **Design system**: palet yang bisa diklik untuk menyalin hex, spesimen font proyek, contoh components.
6. **Keputusan penting**: 3–4 keputusan + alasannya.
7. **Hasil**: Wastu Bali = tabel Lighthouse live; ARKANA = hasil QA. Lalu tombol **Live demo** / **Lihat prototype** + **Repo GitHub** (Wastu Bali) dan catatan kejujuran.
8. **Proyek berikutnya**: kartu besar ke proyek lainnya.
- Screen penuh (beranda Wastu Bali, landing ARKANA) tampil di frame yang bisa di-scroll; semua gambar lazy kecuali header; Open Graph image 1200×630 per halaman.

### Isi per proyek

| | Wastu Bali | ARKANA |
|---|---|---|
| Label | Redesign tugas kampus · hotel fiktif | Proyek konsep · perusahaan fiktif |
| Peran | Desainer UI/UX + front-end developer | Desainer UI/UX |
| Tools | Claude, Claude Code, Playwright, Lighthouse, Vercel | Figma, FigCraft, Claude, Claude Code |
| Tombol | Live demo: https://wastu-bali.vercel.app · Repo: https://github.com/HachiVin/wastu-bali | Lihat prototype (versi Indonesia): https://www.figma.com/proto/OU1kq1oOXSSaZlYTRnBvBM/ARKANA-%E2%80%94-Landing-Page?node-id=16-1064&viewport=162%2C321%2C0.39&t=u6xTWmgmckn0hXYU-1&scaling=scale-down&content-scaling=fixed&page-id=4%3A4 |
| Sumber isi | `wb-hotel/`: README.md, DESIGN.md, REFRESH-PLAN.md, decisions.md, photo-list.md, laporan Lighthouse live | `arkana/`: PRD.md, DESIGN.md, decisions.md, QA-REPORT.md, PROGRESS.md |
| Screenshot | Diambil Claude Code dari situs live (desktop 1440, HP 390, per section) | Export PNG 2x dari Figma oleh Kevin → `assets-source/arkana/` |

**Kejujuran:** kedua proyek diberi label jelas sebagai proyek konsep/fiktif. Tidak ada logo klien, testimoni, atau angka karangan. Semua angka di halaman proyek berasal dari dokumen proyek.

## 7. Kontak

- Email: **kevinaryanto6103@gmail.com** (tidak memakai WhatsApp di versi ini).
- Tombol **"Kirim email"** → `mailto:kevinaryanto6103@gmail.com?subject=Diskusi%20desain%20website` (subjek terisi otomatis).
- Tombol **"Salin email"** di sebelahnya → salin alamat ke clipboard + pesan kecil "Email disalin" (`aria-live`), untuk pengunjung tanpa aplikasi email.
- Alamat email juga tertulis sebagai teks biasa (bisa dipilih dan disalin manual).
- Tampil di: navbar ("Hubungi saya" → lompat ke section Kontak), section Kontak, akhir setiap halaman proyek, footer.

## 8. Persyaratan non-fungsional

| Area | Target |
|---|---|
| Performa | Lighthouse Performance ≥ 90 desktop, ≥ 85 HP (beranda dengan 3D); ≥ 90 halaman proyek. LCP < 2,5 s di HP |
| Aksesibilitas | Lighthouse Accessibility 100; semua konten dan navigasi jalan tanpa 3D; kontras sesuai DESIGN.md |
| SEO | Lighthouse SEO 100; meta + Open Graph image per halaman (preview cantik saat link dibagikan di WhatsApp) |
| Responsif | 360–1920 px tanpa scroll horizontal |
| Gerak | `prefers-reduced-motion` dihormati: dek hero diam, animasi masuk dan scroll dimatikan |
| Biaya | Semua alat dan layanan gratis; tanpa metode pembayaran |

## 9. Teknologi

- **Vite** (build statis) + JavaScript tanpa framework UI.
- **CSS 3D transforms** untuk dek hero (tanpa WebGL/Three.js); **GSAP** (gratis, termasuk ScrollTrigger, Flip, dan SplitText) untuk animasi.
- **View Transitions API** untuk transisi antarhalaman (fallback: tanpa transisi).
- Font: Anybody (variabel), Familjen Grotesk, dan Fragment Mono, semuanya di-host sendiri (lisensi OFL); tanpa CDN font.
- Ikon: Lucide.
- Repo publik `HachiVin/design-portfolio` → Vercel (Hobby), alamat `kevinderafael-design.vercel.app`.

## 10. Di luar lingkup (versi ini)

Daftar jasa dan harga, blog, bahasa Inggris, form kontak, CMS, proyek Pasar Jongke.

## 11. Aset yang dibutuhkan

| Aset | Dari | Status |
|---|---|---|
| Foto profil (menghadap depan, latar putih) | Kevin | ✅ ada |
| Foto wisuda (opsional, bagian Tentang) | Kevin | ✅ ada |
| Export PNG 2x frame ARKANA (landing penuh, hero, halaman komponen, halaman token, 2–3 section terbaik) | Kevin | ✅ ada |
| Link prototype Figma ARKANA versi Indonesia | Kevin | ✅ ada (§6) |
| Screenshot Wastu Bali | Claude Code (Playwright) | ⏳ |
| Paragraf Tentang (disetujui Kevin) | Draf Claude → Kevin | ⏳ |

## 12. Changelog
- v1.5 (2026-12-08): aturan bahasa (istilah teknis Inggris); lead hero dan paragraf Tentang baru; urutan isi halaman proyek diperinci (gaya gelap, H1 Anybody, angka menghitung naik, frame scroll, OG per halaman).
- v1.4 (2026-12-08): beranda gelap seluruhnya; isi section Karya, Proses, Tentang, Kontak diperinci (lihat DESIGN.md v1.4).
- v1.3 (2026-12-08): hero diganti ke konsep "Dek karya 3D" (CSS 3D + GSAP, tanpa Three.js); font display Anybody di-host sendiri menggantikan Panchang/Fontshare.
- v1.2 (2026-12-08): kartu proyek tanpa nomor urut ("01 ·", "02 ·"); label jadi "Redesign tugas kampus · 2026" dan "Proyek konsep · 2026".
- v1.1 (2026-12-07): kontak lewat email (bukan WhatsApp); link prototype ARKANA versi Indonesia; status aset diperbarui.
- v1.0 (2026-12-07): dokumen awal.
