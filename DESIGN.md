# DESIGN.md — Portofolio UI/UX Kevin De Rafael

> v1.3 · 2026-12-08 · Konsep: **"Spesimen"** — situs ini dibaca seperti lembar spesimen desainer: kertas, tinta, satu warna kobalt. Hero: **"Dek karya 3D"** — empat layar karya asli bertumpuk dalam ruang 3D di atas tinta. Pesannya: *Kevin membangun antarmuka dari sistem, bukan asal tempel, dan hasilnya benar-benar live.*
> Dokumen ini sumber kebenaran tampilan. Kode yang berbeda dengan dokumen = ubah dokumennya dulu.

---

## 1. Prinsip

1. **Karya adalah bintangnya.** Bahkan hero berisi karya asli (dek 4 layar), bukan hiasan abstrak. 3D hanya di hero; begitu masuk ke section Karya, tampilan tenang dan screenshot tampil besar.
2. **Satu ide, dijalankan konsisten.** Layar karya adalah benda yang bisa dipegang: di hero ia bertumpuk dalam dek, lalu (fase 3) mendarat menjadi kartu proyek. Di halaman proyek ide "spesimen" muncul sebagai palet, font, dan komponen dengan data mono (`#2B3BF0`, `16/24`). Tidak ada label hiasan bergaya token di atas judul.
3. **Gerak punya alasan.** Setiap animasi menjelaskan sesuatu (menyusun, membuka, membandingkan), bukan sekadar hiasan.
4. **Cepat dan terbaca dulu.** Teks hero dan kartu depan tampil tanpa menunggu animasi; tanpa gerak pun situs tetap utuh.

## 2. Warna

| Token | Hex | Peran |
|---|---|---|
| `--kertas` | `#F2EFE8` | Latar utama |
| `--kertas-redup` | `#E4E0D7` | Panel di atas kertas: latar kartu proyek (bingkai laptop) |
| `--tinta` | `#141414` | Teks utama, latar section gelap (Hero, Kontak, footer) |
| `--kobalt` | `#2B3BF0` | Aksen di latar kertas: link, tombol utama, sorotan |
| `--abu` | `#5E5C57` | Teks sekunder, teks kecil / meta |
| `--mentega` | `#F2C94C` | Aksen di latar tinta **saja**: peran di hero, tombol utama, link, fokus |
| `--garis` | `#D9D4C9` | Garis pemisah dekoratif (bukan border yang wajib terlihat) |

### Pasangan yang boleh (WCAG AA, sudah dihitung)

| Teks | Latar | Rasio |
|---|---|---:|
| tinta | kertas | 16,0 |
| abu | kertas | 5,8 |
| kobalt | kertas | 6,1 |
| kertas | kobalt (tombol) | 6,1 |
| kertas | tinta | 16,0 |
| mentega | tinta | 11,6 |
| tinta | kertas-redup | 14,0 |
| abu | kertas-redup | 5,1 |
| kobalt | kertas-redup | 5,3 |

**Dilarang:** mentega untuk teks di atas kertas (1,4:1); kobalt untuk teks atau tombol di atas tinta (2,6:1) → di section gelap, aksen memakai mentega dan link memakai mentega atau kertas bergaris bawah.

### Warna per area

| Area | Latar | Teks | Aksen |
|---|---|---|---|
| Hero | tinta | kertas | Peran "Desainer UI/UX" mentega (11,6:1); tombol utama mentega + teks tinta (11,6:1); tombol sekunder border + teks kertas (16,0:1) |
| Navbar di atas hero | transparan (tinta di belakangnya) | kertas | Tombol "Hubungi saya" mentega + teks tinta |
| Navbar setelah lewat hero | kertas | tinta | Tombol "Hubungi saya" kobalt + teks kertas |
| Karya, Proses, Tentang | kertas | tinta | kobalt |
| Kontak + footer | tinta | kertas | mentega |

Ritme section: **Hero (tinta) → Karya, Proses, Tentang (kertas) → Kontak + footer (tinta).**

**Semua warna di CSS lewat token.** Tidak ada hex, `rgb()`, atau `color-mix()` di luar `tokens.css`; butuh warna baru → tambahkan token di sini dulu.

Palet tiap proyek (Wastu Bali, ARKANA) tampil **hanya di dalam halaman proyeknya** (spesimen palet), tidak mencemari UI situs.

## 3. Tipografi

| Peran | Font | Sumber | Weight |
|---|---|---|---|
| Nama di hero (satu-satunya) | **Anybody** (variabel: wdth 50–150, wght 100–900) | Google Fonts, OFL → di-host sendiri (`@fontsource-variable/anybody`) | wdth 72, wght 820 |
| Semua judul, isi, UI | **Familjen Grotesk** | Google Fonts, OFL → di-host sendiri (woff2) | 400, 500, 600 |
| Data di halaman proyek | **Fragment Mono** | Google Fonts, OFL → di-host sendiri | 400 |

### Skala ukuran (rasio ±1,25)

| Token | Ukuran | Dipakai untuk |
|---|---:|---|
| `--step--1` | 14px | Teks kecil / meta |
| `--step-0` | 17px | Isi |
| `--step-1` | 21px | Lead, H3 di HP |
| `--step-2` | 27px | H3 di desktop |
| `--step-3` | 34px | H1 di HP |
| `--step-4` | 44px | H2 maks |
| `--step-5` | 56px | H1 dan judul Kontak maks |

### Gaya

| Gaya | Ukuran (HP → desktop) | Font | Line-height | Tracking | Pakai untuk |
|---|---|---|---:|---:|---|
| Display | `clamp(56px, 11vw, 176px)` | Anybody wdth 72 · wght 820 | 0.86 | −0.01em | **Hanya** nama di hero |
| Peran | 20 → 22px | Familjen 500 | 1.3 | 0 | "Desainer UI/UX" di bawah nama |
| H1 | `clamp(34px, 4.2vw, 56px)` | Familjen 500 | 1.05 | −0.02em | Judul halaman proyek |
| H2 | `clamp(30px, 3.2vw, 44px)` | Familjen 500 | 1.1 | −0.02em | Judul section |
| Judul Kontak | `clamp(32px, 4.2vw, 56px)`, maks 18ch | Familjen 500 | 1.08 | −0.02em | Ajakan di section Kontak |
| H3 | 21 → 27px | Familjen 600 | 1.25 | −0.01em | Judul kartu, langkah |
| Lead | 21px | Familjen 400 | 1.5 | 0 | Paragraf pembuka |
| Isi | 17px | Familjen 400 | 1.6 | 0 | Teks isi |
| Kecil / meta | 14px, warna abu | Familjen 400 | 1.45 | 0 | Label kartu proyek, caption, nomor langkah, footer kecil |
| Data | 14px | Fragment Mono 400 | 1.4 | 0 | Hex di spesimen palet, ukuran di spesimen font (halaman proyek saja) |
| Tombol | 16px | Familjen 500 | 1 | 0 | Tombol |

- Anybody **hanya** untuk nama di hero (`font-variation-settings: "wdth" 72, "wght" 820`). Tidak untuk judul section, judul proyek, angka, atau hiasan. Animasi masuk: `wdth` 150 → 72.
- Fragment Mono **hanya** untuk data di halaman proyek. Tidak ada teks mono di beranda.
- Teks kecil memakai huruf normal (tanpa kapital paksa atau huruf kecil paksa, tanpa tracking renggang).
- Fallback metrik untuk Anybody: Arial Bold `size-adjust` 81,7%, Roboto Bold 88,2% (diukur dari lebar nama pada wdth 72/wght 820) supaya nama tidak berganti baris saat font masuk (CLS).
- Nama ditulis sebagai satu text node "Kevin De⏎Rafael": HP `white-space: pre` (tepat 2 baris), mulai 768px `nowrap` (1 baris). Animasi lebar huruf tidak pernah memindah kata atau menggeser titik awal teks (CLS 0).
- Tidak ada font dari CDN pihak ketiga; semua font di-host sendiri.
- Paragraf maks **62ch**.

## 4. Grid, spasi, bentuk

- Skala spasi: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
- Kontainer maks 1320px; padding samping 20 (HP) · 32 (tablet) · 48 (desktop).
- Grid 12 kolom, gap 24. Jarak section 96 (HP) · 160 (desktop).
- Ritme latar: Hero tinta → Karya, Proses, Tentang kertas → Kontak + footer tinta.
- **Garis bantu** (ciri "spesimen"): dua garis vertikal tipis `--garis` di tepi kiri dan kanan kontainer pada desktop, diletakkan di tengah gutter supaya tidak pernah menimpa teks. Hanya di section berlatar kertas. Tanpa garis tengah, tanpa label pojok section. Dekoratif, `aria-hidden`.
- Radius: gambar & kartu **20** (kartu dek hero **14**); tombol **pill**.
- Bayangan: tidak ada. Kedalaman datang dari perspektif 3D, transparansi kartu belakang, dan tumpukan bingkai perangkat.

## 5. Komponen

### 5.1 Navbar
- Kiri: "Kevin De Rafael" (Familjen 600). Kanan: Karya · Tentang · tombol pill "Hubungi saya" (ikon `mail`) yang melompat ke section Kontak.
- Dua keadaan: **di atas hero** latar transparan, teks kertas, tombol mentega + teks tinta, fokus mentega; **setelah lewat hero** latar kertas solid + garis bawah, teks tinta, tombol kobalt + teks kertas, fokus kobalt. HP: link disembunyikan, tinggal nama + tombol ikon `mail` (44×44) ke section Kontak.

### 5.2 Tombol
| Varian | Latar | Teks | Border |
|---|---|---|---|
| Primary | kobalt | kertas | – |
| Secondary | transparan | tinta | 1px tinta |
| Primary on-dark (hero, Kontak) | mentega | tinta | – |
| Secondary on-dark | transparan | kertas | 1px kertas |
- Tinggi 52 (kecil 44), pill, ikon panah opsional.
- **Magnetic hover** (desktop, pointer halus): tombol bergeser ≤ 6px mengikuti kursor; mati di reduced-motion.

### 5.3 Kartu proyek (beranda)
- Panel 16:10 radius 20 berlatar `--kertas-redup`, berisi bingkai laptop ±85% lebar kartu. Di bawahnya teks kecil "Redesign tugas kampus · 2026" (tanpa nomor urut, huruf kapital di awal), judul H3, satu kalimat hasil, link "Lihat proyek →".
- Desktop: **tilt 3D** ±6° mengikuti kursor + gambar `scale(1.03)`. Klik → transisi halaman (View Transitions: gambar kartu menjadi gambar hero halaman proyek).

### 5.4 Bingkai perangkat
- Laptop dan HP **digambar sendiri (SVG/CSS)**, generik, tanpa logo merek. Warna bingkai tinta, layar berisi screenshot.
- Variasi: laptop tunggal · laptop + HP bertumpuk · HP tunggal.

### 5.5 Slider sebelum/sesudah
- Dua gambar ditumpuk; pegangan vertikal kobalt bisa digeser (mouse, sentuh, **dan keyboard ←/→**, role `slider` + `aria-valuenow`).
- Label "sebelum" / "sesudah" (teks kecil).

### 5.6 Spesimen palet
- Deretan swatch warna proyek, kode hex dalam Fragment Mono; klik/Enter → salin hex ke clipboard + toast kecil "Disalin: #B08A4A" (`aria-live`).

### 5.7 Spesimen font
- Nama font besar dalam fontnya sendiri + "Aa" + baris contoh; ukuran/weight dalam Fragment Mono (data).

### 5.8 Langkah proses
- Nomor `01`–`04` (teks kecil, abu), judul H3, 1–2 kalimat, garis penghubung tipis yang "menggambar diri" saat di-scroll (GSAP).

### 5.9 Angka hasil
- Angka besar Familjen 500 (`--step-4`) + teks kecil di bawahnya; angka **menghitung naik** sekali saat terlihat (reduced-motion: langsung tampil).

### 5.10 Blok kontak
- Section latar tinta: kalimat ajakan besar (Familjen 500, gaya "Judul Kontak", kertas), alamat email sebagai teks besar yang bisa dipilih, lalu dua tombol: **"Kirim email"** (on-dark: mentega) dan **"Salin email"** (secondary di latar gelap: teks kertas, border kertas).
- "Salin email" → ikon berubah `mail` → `check` selama 2 detik + pesan "Email disalin" (`aria-live="polite"`).
- Tidak ada tombol mengambang (FAB).

### 5.11 Footer
- Latar tinta. Nama + kalimat penutup, link portofolio AI Engineer, © 2026, kredit (Anybody, Familjen Grotesk & Fragment Mono/Google Fonts, Lucide, GSAP).

## 6. Gerak (umum)

| Elemen | Gerak | Durasi |
|---|---|---|
| Judul section | Baris teks naik dari masker (SplitText per baris) | 0,8s, ease `power3.out` |
| Gambar | Muncul dari masker atas → bawah + `scale 1.08 → 1` | 1s |
| Hover link | Garis bawah memanjang kiri → kanan | 0,3s |
| Antarhalaman | View Transitions (gambar kartu → hero proyek), fade untuk sisanya | 0,5s |
| Smooth scroll | **Tidak** dipakai (scroll bawaan browser lebih aksesibel) | – |

`prefers-reduced-motion: reduce` → semua di atas dimatikan; konten langsung tampil.

## 7. Hero — "Dek karya 3D"

### 7.1 Isi
- Latar tinta. Kiri/atas: nama (Display), peran "Desainer UI/UX" (mentega), lead, tombol "Lihat karya" (primary on-dark) + "Hubungi saya" (secondary on-dark). Kanan/bawah: dek.
- **Dek** = 4 kartu berisi layar karya asli (screenshot 16:10), urutan dari depan ke belakang:
  1. Wastu Bali · beranda (paling depan) → `/karya/wastu-bali/`
  2. ARKANA · hero → `/karya/arkana/`
  3. Wastu Bali · halaman Suite → `/karya/wastu-bali/`
  4. ARKANA · katalog → `/karya/arkana/`
- Ruang 3D **CSS** (tanpa WebGL): wadah `perspective: ~1800px`; dek `transform-style: preserve-3d`; kartu ke-*i* `translateZ(−110px × i)`, rotasi z kecil berbeda per kartu, sedikit geser x/y; kartu belakang makin transparan (opacity ±1 → 0,55).
- Kartu: radius 14, tanpa bayangan, garis tepi 1px `--abu` (terlihat halus di atas tinta). Caption nama proyek (teks kecil) muncul saat kartu di-hover/fokus.
- Di bawah dek, teks kecil: "4 layar dari 2 proyek" (desktop menambah "· gerakkan kursor").

### 7.2 Storyboard

| Fase | Pemicu | Yang terjadi |
|---|---|---|
| 1. Masuk | Halaman dibuka | Kartu terbang masuk dari kedalaman berurutan (stagger, belakang → depan); nama dianimasikan `font-variation-settings` `wdth` 150 → 72. Teks lain tampil langsung. |
| 2. Hidup | Desktop, pointer halus | Seluruh dek berputar ikut kursor: `rotateY` −20° ± 14°, `rotateX` 10° ± 8°, dihaluskan dengan lerp. Kartu yang di-hover/fokus maju `translateZ +40px` dan menampilkan caption nama proyek. |
| 3. Menembus | Desktop, scroll (ScrollTrigger, hero di-pin ±150vh, scrub) | Kartu menyebar di sumbu Z melewati kamera; latar tinta → kertas; kartu Wastu Bali dan ARKANA mendarat ke posisi kartu proyek di section Karya (GSAP Flip), dua lainnya memudar. |

- **HP / layar sentuh:** tanpa pin dan tanpa ikut kursor; dek statis miring (`rotateY −12°`, `rotateX 8°`) + animasi masuk sederhana (kartu naik + muncul berurutan, nama tetap `wdth` 150 → 72). Kartu belakang disebar lebih renggang ke atas supaya tiap kartu punya bidang sentuh ≥ 24px (WCAG 2.5.8). Fase 3 tidak ada.
- **`prefers-reduced-motion: reduce`:** semua statis (dek miring diam, nama langsung wdth 72), konten langsung tampil.

### 7.3 Aturan performa
- Animasi hanya `transform` dan `opacity` (plus `font-variation-settings` sekali di fase 1).
- `will-change` hanya dipasang selama animasi berjalan, lalu dilepas.
- Ikut-kursor memakai `requestAnimationFrame` + lerp; loop berhenti saat hero tidak terlihat (IntersectionObserver) atau tab tidak aktif, dan saat gerak sudah diam.
- Gambar kartu: WebP dengan `srcset` sesuai ukuran tampil; gambar kartu depan **tidak lazy** dan `fetchpriority="high"` (LCP); tiga lainnya lazy.
- Teks hero dirender HTML biasa sejak awal; animasi masuk tidak boleh menahan LCP (nama tidak dimulai dari `opacity: 0`).

### 7.4 Aksesibilitas
- Tiap kartu adalah link ke halaman proyeknya, dengan alt deskriptif; fokus keyboard terlihat (outline mentega) dan memicu efek yang sama dengan hover.
- Dek tidak wajib untuk memahami isi: section Karya memuat link yang sama.
- Rotasi ikut-kursor dekoratif; tidak ada informasi yang hanya muncul lewat gerak.

## 8. Halaman proyek — tata letak

- Header proyek: H1 → label jenis proyek (teks kecil) → baris meta (peran · alat · tahun) → mockup laptop+HP besar. Tidak ada eyebrow di atas H1.
- Isi: kolom teks 6/12 bergantian dengan gambar 6/12 atau gambar lebar penuh; tidak ada dinding teks lebih dari 3 paragraf berturut-turut tanpa gambar.
- Setiap screenshot diberi caption singkat (teks kecil, abu): "beranda · 1440px".
- Bagian sistem desain memakai palet & font **proyek itu**, di atas kartu kertas, supaya terlihat sebagai "spesimen yang dipamerkan".
- Akhir halaman: tombol Live demo / Prototype (primary) + Repo (secondary) + kartu "Proyek berikutnya".

## 9. Gambar & aset

- Screenshot: WebP + fallback JPG, `srcset` 640/1024/1600/2400, lazy kecuali di layar pertama.
- Foto profil: dipotong (latar transparan), diberi **duotone tinta–kertas**; hover desktop → warna asli muncul perlahan.
- Open Graph image 1200×630 per halaman: beranda = nama dalam Anybody (wdth 72, wght 820) di atas tinta + potongan dek; halaman proyek = judul dalam Familjen 500 di atas kertas.

## 10. Aksesibilitas (wajib)

- Satu H1 per halaman, urutan heading benar, `lang="id"`, skip link.
- Fokus keyboard terlihat: outline 2px kobalt (di latar tinta: mentega), offset 3px.
- Target sentuh ≥ 44×44. Teks isi 17px; teks kecil 14px hanya untuk meta.
- Semua interaksi (dek hero, slider, salin hex, tilt) punya padanan keyboard atau tidak wajib untuk memahami isi.

## 11. Hindari

- Font: Inter, Poppins, Montserrat, Satoshi, Clash Display, Geist, Instrument Serif, Space Grotesk, Switzer (sudah dipakai Wastu Bali).
- Gradasi ungu-biru, latar navy + neon, glassmorphism, efek kilau/partikel, kursor kustom yang menggantikan kursor asli.
- Teks kapital renggang, emoji sebagai ikon, "Hi, I'm…", copy generik ("passionate designer", "pengalaman tak terlupakan").
- Eyebrow / label mono di atas judul (`desainer ui/ux · indonesia` di atas H1, dst.).
- Penomoran section bergaya "0X / nama" (`01 / karya`, `02 / proses`).
- Font display di lebih dari satu level (Anybody untuk nama **saja**).
- WebGL/Three.js untuk hero (dek dibuat dengan CSS 3D); font dari CDN pihak ketiga.
- Logo klien, testimoni, angka, atau penghargaan karangan.
- Mockup perangkat bermerek (logo Apple, dsb.).

## 12. Changelog
- v1.3 (2026-12-08): konsep hero diganti dari "Token menyusun antarmuka" (Three.js) ke **"Dek karya 3D"** (CSS 3D + GSAP): §7 ditulis ulang total (isi, storyboard 3 fase, versi HP, reduced-motion, performa, aksesibilitas). Font display Panchang (Fontshare) → Anybody variabel, di-host sendiri, wdth 72 · wght 820, `clamp(56px, 11vw, 176px)`, lh 0.86. Hero berlatar tinta; tabel warna per area + ritme section; navbar dua keadaan; varian tombol on-dark. Semua rencana Three.js/WebGL dihapus.
- v1.2 (2026-12-08): tipografi ditata ulang. Panchang 500 hanya untuk nama di hero, `clamp(48px, 7vw, 104px)`; semua H1/H2/judul Kontak pakai Familjen 500; skala ukuran ±1,25 sebagai token (`--step--1`…`--step-5`); teks kecil Familjen 14px abu menggantikan label mono; Fragment Mono hanya data di halaman proyek. Peran "Desainer UI/UX" di bawah nama. Hapus eyebrow dan label pojok section. Garis bantu tinggal tepi kiri/kanan (di tengah gutter). Token baru `--kertas-redup`; semua warna CSS wajib lewat token. Kartu proyek: laptop ±85%, label tanpa nomor urut. §11 ditambah.
- v1.1 (2026-12-07): kontak lewat email; FAB WhatsApp diganti blok kontak dengan tombol Kirim/Salin email.
- v1.0 (2026-12-07): dokumen awal.
