# DESIGN.md — Portofolio UI/UX Kevin De Rafael

> v1.2 · 2026-12-08 · Konsep: **"Spesimen"** — situs ini dibaca seperti lembar spesimen desainer: kertas, tinta, satu warna kobalt, dan label sistem. Pesannya: *Kevin membangun antarmuka dari sistem, bukan asal tempel.*
> Dokumen ini sumber kebenaran tampilan. Kode yang berbeda dengan dokumen = ubah dokumennya dulu.

---

## 1. Prinsip

1. **Karya adalah bintangnya.** 3D hanya di hero; begitu masuk ke karya, tampilan tenang dan screenshot tampil besar.
2. **Satu ide, dijalankan konsisten.** Kepingan token → menyusun antarmuka. Di beranda ide ini hidup di hero 3D; di halaman proyek ia muncul sebagai spesimen (palet, font, komponen) dengan data mono (`#2B3BF0`, `16/24`). Tidak ada label hiasan bergaya token di atas judul.
3. **Gerak punya alasan.** Setiap animasi menjelaskan sesuatu (menyusun, membuka, membandingkan), bukan sekadar hiasan.
4. **Cepat dan terbaca dulu.** Konten tampil sebelum 3D; tanpa 3D pun situs tetap utuh.

## 2. Warna

| Token | Hex | Peran |
|---|---|---|
| `--kertas` | `#F2EFE8` | Latar utama |
| `--kertas-redup` | `#E4E0D7` | Panel di atas kertas: latar kartu proyek (bingkai laptop) |
| `--tinta` | `#141414` | Teks utama, latar section gelap (Kontak, footer) |
| `--kobalt` | `#2B3BF0` | Aksen tunggal: link, tombol utama, kepingan 3D utama, sorotan |
| `--abu` | `#5E5C57` | Teks sekunder, teks kecil / meta |
| `--mentega` | `#F2C94C` | Kepingan 3D dan sorotan **di latar tinta saja** |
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

**Dilarang:** mentega untuk teks di atas kertas (1,4:1); kobalt untuk teks di atas tinta (2,6:1) → di section gelap, link memakai mentega atau kertas bergaris bawah.

**Semua warna di CSS lewat token.** Tidak ada hex, `rgb()`, atau `color-mix()` di luar `tokens.css`; butuh warna baru → tambahkan token di sini dulu.

Palet tiap proyek (Wastu Bali, ARKANA) tampil **hanya di dalam halaman proyeknya** (spesimen palet), tidak mencemari UI situs.

## 3. Tipografi

| Peran | Font | Sumber | Weight |
|---|---|---|---|
| Nama di hero (satu-satunya) | **Panchang** | Fontshare (CDN resmi, jangan di-host di repo) | 500 saja |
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
| Display | `clamp(48px, 7vw, 104px)` | Panchang 500 | 0.92 | −0.02em | **Hanya** nama di hero |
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

- Panchang **hanya** untuk nama di hero, weight 500. Tidak untuk judul section, judul proyek, angka, atau hiasan.
- Fragment Mono **hanya** untuk data di halaman proyek. Tidak ada teks mono di beranda.
- Teks kecil memakai huruf normal (tanpa kapital paksa atau huruf kecil paksa, tanpa tracking renggang).
- Fallback metrik untuk Panchang (`size-adjust` Arial 154%, Roboto 166%) supaya nama tidak berganti baris saat font CDN masuk (CLS).
- Paragraf maks **62ch**.

## 4. Grid, spasi, bentuk

- Skala spasi: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
- Kontainer maks 1320px; padding samping 20 (HP) · 32 (tablet) · 48 (desktop).
- Grid 12 kolom, gap 24. Jarak section 96 (HP) · 160 (desktop).
- **Garis bantu** (ciri "spesimen"): dua garis vertikal tipis `--garis` di tepi kiri dan kanan kontainer pada desktop, diletakkan di tengah gutter supaya tidak pernah menimpa teks. Tanpa garis tengah, tanpa label pojok section. Dekoratif, `aria-hidden`.
- Radius: gambar & kartu **20**; tombol **pill**; kepingan 3D bervariasi.
- Bayangan: tidak ada. Kedalaman datang dari 3D dan tumpukan bingkai perangkat.

## 5. Komponen

### 5.1 Navbar
- Kiri: "Kevin De Rafael" (Familjen 600). Kanan: Karya · Tentang · tombol pill kobalt "Hubungi saya" (ikon `mail`) yang melompat ke section Kontak.
- Latar kertas transparan → solid + garis bawah setelah scroll. HP: link disembunyikan, tinggal nama + tombol ikon `mail` (44×44) ke section Kontak.

### 5.2 Tombol
| Varian | Latar | Teks | Border |
|---|---|---|---|
| Primary | kobalt | kertas | – |
| Secondary | transparan | tinta | 1px tinta |
| On-dark | mentega | tinta | – |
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
- Latar tinta. Nama + kalimat penutup, link portofolio AI Engineer, © 2026, kredit (Panchang/Fontshare, Familjen Grotesk & Fragment Mono/Google Fonts, Lucide, Three.js, GSAP).

## 6. Gerak (umum)

| Elemen | Gerak | Durasi |
|---|---|---|
| Judul section | Baris teks naik dari masker (SplitText per baris) | 0,8s, ease `power3.out` |
| Gambar | Muncul dari masker atas → bawah + `scale 1.08 → 1` | 1s |
| Hover link | Garis bawah memanjang kiri → kanan | 0,3s |
| Antarhalaman | View Transitions (gambar kartu → hero proyek), fade untuk sisanya | 0,5s |
| Smooth scroll | **Tidak** dipakai (scroll bawaan browser lebih aksesibel) | – |

`prefers-reduced-motion: reduce` → semua di atas dimatikan; konten langsung tampil.

## 7. Hero 3D — "Token menyusun antarmuka"

### 7.1 Isi adegan
- ±36 kepingan (HP: 14), 4 jenis bentuk dari "bahan" design system:
  - **Swatch**: tabung pipih (seperti chip warna) — kobalt, mentega, tinta, kertas.
  - **Huruf**: panel tipis bertuliskan "Aa" (tekstur kanvas dari Familjen Grotesk 600).
  - **Tombol**: kapsul (pill) kobalt.
  - **Kartu**: kotak tipis membulat warna kertas dengan 2 garis abu.
- Material: matte (roughness tinggi), satu cahaya utama hangat + ambient. Tanpa refleksi kaca, tanpa neon, tanpa partikel berkilau.

### 7.2 Storyboard
| Fase | Pemicu | Yang terjadi |
|---|---|---|
| A. Melayang | Halaman dibuka | Kepingan melayang pelan, berputar sedikit; nama + kalimat tampil di atasnya (teks HTML biasa, bukan di dalam 3D). |
| B. Bereaksi | Kursor bergerak (desktop) / miring HP diabaikan | Kepingan di dekat kursor terdorong menjauh lembut lalu kembali; kamera sedikit mengikuti kursor (parallax ≤ 3°). |
| C. Menyusun | Scroll 0 → 100% tinggi hero (ScrollTrigger, scrub) | Kepingan bergerak ke posisi grid dan membentuk **wireframe halaman web**: bar navigasi (pill), blok hero (kartu besar), 3 kartu, tombol kobalt. Teks kecil muncul: "token → komponen → antarmuka". |
| D. Selesai | Akhir hero | Wireframe memudar, section Karya muncul di posisi yang sama (kesan "antarmuka itu jadi nyata"). |

### 7.3 Aturan performa
- Kanvas dimuat **setelah** teks hero tampil (dynamic import), dengan poster PNG statis sebagai pengganti sementara.
- DPR maks 1,5; satu draw call per jenis bentuk (InstancedMesh); render berhenti saat hero tidak terlihat atau tab tidak aktif.
- HP: 14 kepingan, tanpa reaksi kursor, fase C disederhanakan (kepingan menyusun tanpa wireframe detail).
- `prefers-reduced-motion` atau WebGL tidak tersedia → tampilkan **gambar statis wireframe** (poster), tanpa kanvas.
- Kanvas `aria-hidden="true"`; semua makna ada di teks HTML.

## 8. Halaman proyek — tata letak

- Header proyek: H1 → label jenis proyek (teks kecil) → baris meta (peran · alat · tahun) → mockup laptop+HP besar. Tidak ada eyebrow di atas H1.
- Isi: kolom teks 6/12 bergantian dengan gambar 6/12 atau gambar lebar penuh; tidak ada dinding teks lebih dari 3 paragraf berturut-turut tanpa gambar.
- Setiap screenshot diberi caption singkat (teks kecil, abu): "beranda · 1440px".
- Bagian sistem desain memakai palet & font **proyek itu**, di atas kartu kertas, supaya terlihat sebagai "spesimen yang dipamerkan".
- Akhir halaman: tombol Live demo / Prototype (primary) + Repo (secondary) + kartu "Proyek berikutnya".

## 9. Gambar & aset

- Screenshot: WebP + fallback JPG, `srcset` 640/1024/1600/2400, lazy kecuali di layar pertama.
- Foto profil: dipotong (latar transparan), diberi **duotone tinta–kertas**; hover desktop → warna asli muncul perlahan.
- Open Graph image 1200×630 per halaman: beranda = nama dalam Panchang 500; halaman proyek = judul dalam Familjen 500. Di atas kertas + satu kepingan kobalt.

## 10. Aksesibilitas (wajib)

- Satu H1 per halaman, urutan heading benar, `lang="id"`, skip link.
- Fokus keyboard terlihat: outline 2px kobalt (di latar tinta: mentega), offset 3px.
- Target sentuh ≥ 44×44. Teks isi 17px; teks kecil 14px hanya untuk meta.
- Semua interaksi (slider, salin hex, tilt) punya padanan keyboard atau tidak wajib untuk memahami isi.

## 11. Hindari

- Font: Inter, Poppins, Montserrat, Satoshi, Clash Display, Geist, Instrument Serif, Space Grotesk, Switzer (sudah dipakai Wastu Bali).
- Gradasi ungu-biru, latar navy + neon, glassmorphism, efek kilau/partikel, kursor kustom yang menggantikan kursor asli.
- Teks kapital renggang, emoji sebagai ikon, "Hi, I'm…", copy generik ("passionate designer", "pengalaman tak terlupakan").
- Eyebrow / label mono di atas judul (`desainer ui/ux · indonesia` di atas H1, dst.).
- Penomoran section bergaya "0X / nama" (`01 / karya`, `02 / proses`).
- Font display di lebih dari satu level (Panchang untuk nama **saja**).
- Logo klien, testimoni, angka, atau penghargaan karangan.
- Mockup perangkat bermerek (logo Apple, dsb.).

## 12. Changelog
- v1.2 (2026-12-08): tipografi ditata ulang. Panchang 500 hanya untuk nama di hero, `clamp(48px, 7vw, 104px)`; semua H1/H2/judul Kontak pakai Familjen 500; skala ukuran ±1,25 sebagai token (`--step--1`…`--step-5`); teks kecil Familjen 14px abu menggantikan label mono; Fragment Mono hanya data di halaman proyek. Peran "Desainer UI/UX" di bawah nama. Hapus eyebrow dan label pojok section. Garis bantu tinggal tepi kiri/kanan (di tengah gutter). Token baru `--kertas-redup`; semua warna CSS wajib lewat token. Kartu proyek: laptop ±85%, label tanpa nomor urut. §11 ditambah.
- v1.1 (2026-12-07): kontak lewat email; FAB WhatsApp diganti blok kontak dengan tombol Kirim/Salin email.
- v1.0 (2026-12-07): dokumen awal.
