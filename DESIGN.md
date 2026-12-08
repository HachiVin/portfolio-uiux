# DESIGN.md — Portofolio UI/UX Kevin De Rafael

> v1.5 · 2026-12-08 · Konsep: **"Spesimen"** — situs ini dibaca seperti lembar spesimen desainer. **Seluruh situs gelap** (beranda dan halaman proyek): tinta + permukaan berlapis, cahaya hanya dari screenshot karya dan aksen mentega. Hero: **"Dek karya 3D"** — empat layar karya asli bertumpuk dalam ruang 3D, lalu mendarat menjadi kartu proyek. Pesannya: *Kevin membangun antarmuka dari sistem, bukan asal tempel, dan hasilnya benar-benar live.*
> Dokumen ini sumber kebenaran tampilan. Kode yang berbeda dengan dokumen = ubah dokumennya dulu.

---

## 1. Prinsip

1. **Karya adalah bintangnya.** Bahkan hero berisi karya asli (dek 4 layar), bukan hiasan abstrak. Di latar gelap, warna terang hanya datang dari screenshot karya dan aksen mentega, jadi mata langsung ke karya.
2. **Satu ide, dijalankan konsisten.** Layar karya adalah benda yang bisa dipegang: di hero ia bertumpuk dalam dek, lalu (fase 3) mendarat menjadi kartu proyek. Di halaman proyek ide "spesimen" muncul sebagai palet, font, dan komponen dengan data mono (`#2B3BF0`, `16/24`). Tidak ada label hiasan bergaya token di atas judul.
3. **Gerak punya alasan.** Setiap animasi menjelaskan sesuatu (menyusun, membuka, membandingkan), bukan sekadar hiasan. Satu gerakan tanda tangan dipakai berulang: huruf Anybody menyempit dari lebar (`wdth` 150 → 72).
4. **Cepat dan terbaca dulu.** Teks hero dan kartu depan tampil tanpa menunggu animasi; tanpa gerak pun situs tetap utuh.

## 2. Warna

| Token | Hex | Peran |
|---|---|---|
| `--kertas` | `#F2EFE8` | Teks utama di semua halaman; latar **kartu spesimen** (palet & font proyek) di halaman proyek |
| `--kertas-redup` | `#E4E0D7` | Panel di dalam kartu spesimen |
| `--tinta` | `#141414` | Latar semua halaman; teks di atas mentega dan di kartu spesimen |
| `--permukaan-1` | `#1C1C1A` | Permukaan lapis 1 di atas tinta: kartu proyek, panel proses |
| `--permukaan-2` | `#24241F` | Permukaan lapis 2: chip alat, latar foto, trek cincin skor, garis tepi halus |
| `--kobalt` | `#2B3BF0` | Cadangan. **Tidak dipakai di v1.5** (semua halaman gelap; aksen = mentega). |
| `--abu` | `#5E5C57` | Teks sekunder di dalam kartu spesimen (kertas). Di latar gelap hanya garis tepi dekoratif, **bukan teks** |
| `--mentega` | `#F2C94C` | Aksen tunggal situs (di atas tinta/permukaan **saja**): peran di hero, kata kunci, tombol utama, penanda, cincin skor, lencana, fokus |
| `--garis` | `#D9D4C9` | Teks sekunder / kecil di latar gelap (tinta & permukaan) |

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
| kertas | permukaan-1 | 14,9 |
| kertas | permukaan-2 | 13,6 |
| garis | tinta | 12,5 |
| garis | permukaan-1 | 11,6 |
| garis | permukaan-2 | 10,5 |
| mentega | permukaan-1 | 10,8 |
| mentega | permukaan-2 | 9,8 |

**Dilarang:** mentega untuk teks atau fokus di atas kertas (1,4:1); kobalt di atas tinta/permukaan (2,2–2,6:1); abu sebagai teks di atas tinta/permukaan (2,3–2,8:1) → teks sekunder di beranda memakai `--garis`.

### Warna per area

| Area | Latar | Teks | Aksen |
|---|---|---|---|
| Beranda (semua section) | tinta | kertas; teks kecil garis | mentega |
| Kartu proyek, panel proses | permukaan-1 | kertas; teks kecil garis | mentega |
| Chip alat, latar foto, trek cincin | permukaan-2 | kertas | mentega |
| Navbar beranda (selalu gelap) | transparan di atas hero → tinta + garis bawah permukaan-2 setelah scroll | kertas | Tombol "Hubungi saya" mentega + teks tinta |
| Halaman proyek | tinta + permukaan-1/2 (sama dengan beranda) | kertas; teks kecil garis | mentega |
| Kartu spesimen (palet, font proyek) di halaman proyek | kertas | tinta; teks kecil abu; data Fragment Mono tinta | fokus tinta (16:1) |

Ritme semua halaman: **satu latar tinta dari atas sampai footer**; pemisahan section datang dari jarak, H2 besar, dan permukaan berlapis, bukan pergantian warna latar.

**Semua warna di CSS lewat token.** Tidak ada hex, `rgb()`, atau `color-mix()` di luar `tokens.css`; butuh warna baru → tambahkan token di sini dulu.

Palet tiap proyek (Wastu Bali, ARKANA) tampil hanya sebagai **artefak yang dipamerkan**: di halaman proyeknya dan di panel "Sistem" section Proses (keping warna Wastu Bali). Tidak pernah dipakai untuk UI situs.

## 3. Tipografi

| Peran | Font | Sumber | Weight |
|---|---|---|---|
| Display: nama di hero, judul section beranda (H2), nama proyek di kartu Karya, H1 halaman proyek | **Anybody** (variabel: wdth 50–150, wght 100–900) | Google Fonts, OFL → di-host sendiri (`@fontsource-variable/anybody`) | wdth 72; wght 820 (nama hero, H1 proyek) / 800 (H2, nama proyek) |
| Semua teks lain: H2 halaman proyek, H3, isi, UI | **Familjen Grotesk** | Google Fonts, OFL → di-host sendiri (woff2) | 400, 500, 600 |
| Data di halaman proyek | **Fragment Mono** | Google Fonts, OFL → di-host sendiri | 400 |

### Skala ukuran (rasio ±1,25)

| Token | Ukuran | Dipakai untuk |
|---|---:|---|
| `--step--1` | 14px | Teks kecil / meta |
| `--step-0` | 17px | Isi |
| `--step-1` | 21px | Lead, H3 di HP |
| `--step-2` | 27px | H3 di desktop |
| `--step-3` | 34px | H1 di HP |
| `--step-4` | 44px | Angka besar |
| `--step-5` | 56px | H1 halaman proyek maks |

### Gaya

| Gaya | Ukuran (HP → desktop) | Font | Line-height | Tracking | Pakai untuk |
|---|---|---|---:|---:|---|
| Display | `clamp(56px, 11vw, 176px)` | Anybody wdth 72 · wght 820 | 0.86 | −0.01em | **Hanya** nama di hero |
| Peran | 20 → 22px | Familjen 500 | 1.3 | 0 | "Desainer UI/UX" di bawah nama |
| H1 proyek | `clamp(56px, 10vw, 144px)` | Anybody wdth 72 · wght 820 | 0.86 | −0.01em | Nama proyek di header halaman proyek ("Wastu Bali", "ARKANA"); `wdth` 150 → 72 saat halaman dibuka |
| H2 proyek | `clamp(30px, 3.2vw, 44px)` | Familjen 500 | 1.1 | −0.02em | Judul section halaman proyek (Ringkasan, Konteks, …) |
| H2 (display level 2) | `clamp(48px, 7vw, 112px)` | Anybody wdth 72 · wght 800 | 0.9 | −0.01em | Judul section beranda, sentence case (termasuk "Ayo bikin websitemu." di Kontak) |
| Nama proyek (kartu Karya) | `clamp(40px, 4.6vw, 72px)` | Anybody wdth 72 → 110 (hover) · wght 800 | 0.9 | −0.01em | "Wastu Bali", "ARKANA" di kartu proyek beranda |
| H3 | 21 → 27px | Familjen 600 | 1.25 | −0.01em | Judul langkah proses |
| Lead | 21px | Familjen 400 | 1.5 | 0 | Paragraf pembuka. Kata kunci (mis. "UI/UX design") boleh disorot: mentega + weight 600 |
| Angka ringkasan | `clamp(44px, 5vw, 72px)` | Familjen 500, angka tabular | 1 | −0.02em | 3 angka besar di Ringkasan halaman proyek |
| Isi | 17px | Familjen 400 | 1.6 | 0 | Teks isi |
| Kecil / meta | 14px; beranda: warna garis, halaman proyek: abu | Familjen 400 | 1.45 | 0 | Label kartu proyek, caption, nomor langkah, catatan audit, footer kecil |
| Data | 14px | Fragment Mono 400 | 1.4 | 0 | Hex di spesimen palet, ukuran di spesimen font (halaman proyek saja) |
| Tombol | 16px | Familjen 500 | 1 | 0 | Tombol |

- Anybody **hanya** untuk empat tempat: nama di hero (wght 820), H2 section beranda (wght 800), nama proyek di kartu Karya (wght 800), dan H1 halaman proyek (wght 820). Tidak untuk H2 halaman proyek, H3, angka, label, tombol, atau hiasan.
- **Gerakan tanda tangan:** nama hero, H1 halaman proyek, dan setiap H2 beranda muncul dengan `wdth` 150 → 72, sekali saja saat masuk layar (`power3.out`, 0,9–1,2s). Kontak: `wdth` 72 → 120 → 72 saat section masuk layar. Nama proyek: 72 → 110 saat kartu di-hover/fokus.
- Baris judul Anybody dikunci (`white-space: pre` di HP, `nowrap` mulai 768px; satu text node dengan ⏎ di titik patah) supaya perubahan lebar huruf tidak pernah memindah kata ke baris lain (CLS 0). Section memotong kelebihan lebar sesaat (`overflow-x: clip`).
- Fragment Mono **hanya** untuk data di halaman proyek: kode hex dan ukuran/weight di spesimen. Tidak ada teks mono di beranda (hex di keping palet Proses memakai Familjen).
- Teks kecil memakai huruf normal (tanpa kapital paksa atau huruf kecil paksa, tanpa tracking renggang).
- Fallback metrik untuk Anybody: Arial Bold `size-adjust` 81,7%, Roboto Bold 88,2% (diukur dari lebar nama pada wdth 72/wght 820) supaya nama tidak berganti baris saat font masuk (CLS).
- Fallback metrik untuk Familjen Grotesk (v1.5): Arial `size-adjust` 93,6% (400) dan 96,1% (500), Arial Bold 91,2% (600), ascent/descent disamakan, supaya jumlah baris teks tidak berubah saat font masuk (CLS).
- Nama ditulis sebagai satu text node "Kevin De⏎Rafael": HP `white-space: pre` (tepat 2 baris), mulai 768px `nowrap` (1 baris). Animasi lebar huruf tidak pernah memindah kata atau menggeser titik awal teks (CLS 0).
- Tidak ada font dari CDN pihak ketiga; semua font di-host sendiri.
- Paragraf maks **62ch**.

## 4. Grid, spasi, bentuk

- Skala spasi: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
- Kontainer maks 1320px; padding samping 20 (HP) · 32 (tablet) · 48 (desktop).
- Grid 12 kolom, gap 24. Jarak section 96 (HP) · 160 (desktop).
- Ritme latar semua halaman: tinta dari atas sampai bawah; kedalaman dari permukaan-1 / permukaan-2 dan kartu spesimen kertas.
- **Garis bantu:** dihapus di v1.5 (dulu hanya di halaman berlatar kertas; kini semua halaman gelap).
- Radius: kartu & panel **20**; gambar di dalam bingkai dan kartu dek hero **14**; tombol, chip, lencana **pill**.
- Bayangan: tidak ada. Kedalaman datang dari perspektif 3D, transparansi kartu belakang, dan tumpukan bingkai perangkat.

## 5. Komponen

### 5.1 Navbar
- Kiri: "Kevin De Rafael" (Familjen 600). Kanan: Karya · Tentang · tombol pill "Hubungi saya" (ikon `mail`) yang melompat ke section Kontak.
- **Beranda: selalu gelap.** Di atas hero latar transparan; setelah scroll latar tinta + garis bawah `--permukaan-2`. Teks kertas, tombol mentega + teks tinta, fokus mentega. **Halaman proyek:** sama dengan beranda (gelap). HP: link disembunyikan, tinggal nama + tombol ikon `mail` (44×44) ke section Kontak.

### 5.2 Tombol
| Varian | Latar | Teks | Border |
|---|---|---|---|
| Primary on-dark (semua halaman) | mentega | tinta | – |
| Secondary on-dark | transparan | kertas | 1px kertas |
- Tinggi 52 (kecil 44), pill, ikon panah opsional.
- **Magnetic hover** (desktop, pointer halus): tombol bergeser ≤ 6px mengikuti kursor; mati di reduced-motion.

### 5.3 Kartu proyek (beranda)
- Dua kartu besar **bertumpuk** (desktop: `position: sticky`; kartu kedua naik menutupi kartu pertama, kartu pertama mengecil ke `scale 0.94` dan meredup lewat lapisan tinta `opacity` 0 → 0,5, scrub). HP: kartu berurutan biasa.
- Kartu: panel `--permukaan-1` radius 20. Isi: screenshot besar 16:10 dalam bingkai (radius 14, garis tepi 1px permukaan-2), nama proyek (Anybody, melebar `wdth` 72 → 110 saat hover/fokus), label jenis proyek (teks kecil, garis), satu kalimat hasil.
- Gambar kartu Wastu Bali dan ARKANA adalah **tempat mendarat** kartu dek hero (§7.2 fase 3).
- Desktop, pointer halus: **tilt 3D** ±6° mengikuti kursor (rAF + lerp); **lencana bulat mentega "Lihat proyek"** mengikuti kursor di dalam area kartu (bukan pengganti kursor sistem; kursor asli tetap tampil). Lencana `aria-hidden`, tidak muncul di HP, keyboard, atau reduced-motion.
- Seluruh kartu dapat diklik (link nama proyek diregangkan); fokus keyboard terlihat (outline mentega di kartu). HP / tanpa hover: teks "Lihat proyek →" tampil statis.

### 5.4 Bingkai perangkat
- Laptop dan HP **digambar sendiri (SVG/CSS)**, generik, tanpa logo merek. Bingkai `--permukaan-2` dengan garis tepi 1px `--abu` (terlihat di atas tinta), layar berisi screenshot.
- **Frame scroll:** screen penuh yang sangat tinggi (beranda Wastu Bali, landing ARKANA, Foundations) tampil di dalam layar laptop/frame dengan `overflow-y: auto`, bukan dimuat raksasa. Frame bisa difokus keyboard (`tabindex="0"`, `role="region"` + label) dan memakai varian gambar ≤ 1024 px lebar, lazy.
- Variasi: laptop tunggal · laptop + HP bertumpuk · HP tunggal.

### 5.5 Slider sebelum/sesudah
- Dua gambar ditumpuk; pegangan vertikal bisa digeser (mouse, sentuh, **dan keyboard ←/→, Home/End**, role `slider` + `aria-valuenow` + `aria-valuetext`). Pegangan mentega di semua halaman. Gerak pegangan memakai `transform`, potongan gambar memakai `clip-path` (diubah saat input, bukan animasi).
- Label "Sebelum" / "Sesudah" (teks kecil).

### 5.6 Spesimen palet
- Deretan swatch warna proyek (tombol); klik/Enter → salin hex ke clipboard + pesan "Disalin: #B08A4A" (`aria-live="polite"`). Hex: Fragment Mono di halaman proyek (di atas kartu spesimen kertas, fokus tinta), Familjen teks kecil di beranda.

### 5.7 Spesimen font
- Nama font besar dalam fontnya sendiri + "Aa" + baris contoh; ukuran/weight dalam Fragment Mono (data).
- Font proyek yang tidak di-host situs ini (Switzer milik Wastu Bali; Space Grotesk, Inter, JetBrains Mono milik ARKANA) ditampilkan sebagai **SVG kerangka huruf** (outline glyph) dengan teks alternatif, bukan dimuat sebagai font.

### 5.8 Proses — 4 panel artefak
- H2 "Cara saya bekerja". Empat panel `--permukaan-1`: nomor `01`–`04` (teks kecil), judul H3, teks langkah, dan **visual dari artefak asli** proyek Wastu Bali:
  1. **Audit**: screenshot beranda Wastu Bali *sebelum* redesign + 3 penanda bulat mentega bernomor, dengan catatan temuan audit (teks kecil, sentence case): "Foto 1–6 MB, total 49 MB", "Teks tipis abu-abu sulit dibaca", "Tidak responsive di HP".
  2. **Design System**: keping palet Wastu Bali (#2B2622 #5A4636 #B08A4A #D8CBB4 #F7F3EC #9A3B24; spesimen palet §5.6) + spesimen "Aa" Switzer (§5.7).
  3. **Build**: slider sebelum/sesudah mini (§5.5), beranda lama vs beranda baru.
  4. **Testing**: 4 cincin skor (§5.9).
- **Desktop (≥ 1024px):** section di-pin; 4 panel bergeser horizontal mengikuti scroll (scrub). Fokus keyboard ke elemen di panel yang belum terlihat → halaman di-scroll ke posisi panel itu (tidak ada elemen terfokus yang tersembunyi). Lebar trek dipotong `overflow: clip` (tidak bocor jadi scroll horizontal).
- **HP / reduced-motion:** panel menumpuk vertikal, tanpa pin.

### 5.9 Cincin skor
- Cincin 4 skor Lighthouse mobile beranda Wastu Bali di situs live: Performance 94, Accessibility 100, Best Practices 100, SEO 100 (laporan live 2026-12-07). Angka (Familjen 500, `--step-3`) di tengah, label di bawah (teks kecil).
- Isian mentega di atas trek permukaan-2; terisi sekali saat panel terlihat. Dibuat dengan **dua setengah-cakram yang diputar** (`transform: rotate`) di balik jendela `clip-path` statis, bukan `stroke-dashoffset`. Reduced-motion: langsung penuh.

### 5.10 Blok kontak
- H2 "Ayo bikin websitemu." (Anybody, gaya H2; hurufnya melebar `wdth` 72 → 120 lalu kembali ke 72 saat section masuk layar, sekali). Di bawahnya kalimat pendukung (lead), alamat email sebagai teks besar yang bisa dipilih, lalu dua tombol: **"Kirim email"** (primary on-dark: mentega) dan **"Salin email"** (secondary on-dark: teks kertas, border kertas).
- "Salin email" → ikon berubah `mail` → `check` selama 2 detik + pesan "Email disalin" (`aria-live="polite"`).
- Tidak ada tombol mengambang (FAB).

### 5.11 Footer
- Latar tinta. Nama + kalimat penutup, link portofolio AI Engineer, © 2026, kredit (Anybody, Familjen Grotesk & Fragment Mono/Google Fonts, Lucide, GSAP).

### 5.12 Tentang — dek foto
- H2 "Tentang saya". Dua foto bertumpuk seperti dek kecil: profil-depan (potongan, di depan) dan profil-wisuda (di belakang, miring), kartu radius 20 berlatar permukaan-2.
- Foto tampil hitam-putih (grayscale) agar menyatu dengan latar gelap; hover desktop → warna asli muncul perlahan (lapisan warna `opacity`).
- Desktop, pointer halus: dek foto miring ikut kursor (rAF + lerp, maks ±8°), berhenti saat tidak terlihat.
- Paragraf "tentang" dan daftar alat (chip pill `--permukaan-2`, teks kertas).

### 5.13 Angka ringkasan (halaman proyek)
- Tiga angka besar di Ringkasan, masing-masing dengan label teks kecil. Angka **menghitung naik** sekali saat terlihat (1,4s, `power3.out`), format Indonesia (koma desimal). Lebar angka dikunci (angka tabular + bayangan nilai akhir yang tak terlihat) supaya tidak menggeser tata letak. Pembaca layar membaca nilai akhir. Reduced-motion: langsung nilai akhir.
- Semua angka berasal dari dokumen proyek (lihat catatan sumber di laporan); tidak ada angka karangan.

## 6. Gerak (umum)

| Elemen | Gerak | Durasi / easing |
|---|---|---|
| H2 section | `wdth` 150 → 72 saat masuk layar, sekali (gerakan tanda tangan) | 1,1s, `power3.out` |
| H1 halaman proyek | `wdth` 150 → 72 saat halaman dibuka | 1,2s, `power3.out` |
| Angka ringkasan | menghitung naik saat terlihat, sekali | 1,4s, `power3.out` |
| H2 Kontak | `wdth` 72 → 120 → 72 saat section masuk layar, sekali | 0,6s + 0,6s, `power3.out` |
| Nama proyek | `wdth` 72 → 110 saat hover/fokus kartu | 0,5s (transisi CSS) |
| Kartu proyek bertumpuk | `scale` 1 → 0,94 + lapisan peredup `opacity` 0 → 0,5 | scrub |
| Panel Proses | `translateX` trek, section di-pin | scrub |
| Cincin skor | setengah-cakram `rotate` | 1,2s, `power3.out` |
| Tilt (kartu proyek, dek foto) & lencana | rAF + lerp | – |
| Hover link | Garis bawah memanjang kiri → kanan | 0,3s |
| Smooth scroll | **Tidak** dipakai (scroll bawaan browser lebih aksesibel) | – |

- Easing masuk seragam `power3.out`; durasi masuk 0,9–1,2s.
- **Hanya `transform`, `opacity`, dan `font-variation-settings`** yang dianimasikan.
- `prefers-reduced-motion: reduce` → semua statis: tanpa pin, panel vertikal, H2 langsung `wdth` 72, cincin langsung penuh, tanpa tilt dan lencana.
- **HP (< 1024px):** versi sederhana: tanpa pin, tanpa tilt/lencana; H2 dan cincin tetap beranimasi sekali.
- Semua loop rAF berhenti saat elemennya tidak terlihat atau tab tidak aktif.
- Library: GSAP + ScrollTrigger + Flip saja.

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
| 3. Menembus | Desktop (≥ 1024px), scroll (ScrollTrigger, hero di-pin ±150vh, scrub) | Dek meluruskan diri (rotasi → 0); kartu Suite dan katalog terbang di sumbu Z melewati kamera sambil memudar; teks hero memudar. Setelah pin lepas, kartu Wastu Bali dan ARKANA (salinan di lapisan `fixed`) mendarat **tepat** di gambar kartu proyek masing-masing di section Karya (posisi dihitung langsung dari kedua elemen tiap frame). **Latar tetap tinta.** |

- **HP / layar sentuh:** tanpa pin dan tanpa ikut kursor; dek statis miring (`rotateY −12°`, `rotateX 8°`) + animasi masuk sederhana (kartu naik + muncul berurutan, nama tetap `wdth` 150 → 72). Kartu belakang disebar lebih renggang ke atas supaya tiap kartu punya bidang sentuh ≥ 24px (WCAG 2.5.8). Fase 3 tidak ada.
- **`prefers-reduced-motion: reduce`:** semua statis (dek miring diam, nama langsung wdth 72), konten langsung tampil.

### 7.3 Aturan performa
- Animasi hanya `transform` dan `opacity` (plus `font-variation-settings` di fase 1).
- `will-change` hanya dipasang selama animasi berjalan, lalu dilepas.
- Ikut-kursor memakai `requestAnimationFrame` + lerp; loop berhenti saat hero tidak terlihat (IntersectionObserver) atau tab tidak aktif, dan saat gerak sudah diam.
- Gambar kartu: WebP dengan `srcset` sesuai ukuran tampil; gambar kartu depan **tidak lazy** dan `fetchpriority="high"` (LCP); tiga lainnya lazy.
- Desktop (≥ 1024px): hero minimal setinggi layar (= area pin fase 3), supaya section Karya selalu mulai di bawah layar pertama dan pin-spacer tidak menggeser konten yang terlihat (CLS 0).
- Teks hero dirender HTML biasa sejak awal; animasi masuk tidak boleh menahan LCP (nama tidak dimulai dari `opacity: 0`).

### 7.4 Aksesibilitas
- Tiap kartu adalah link ke halaman proyeknya, dengan alt deskriptif; fokus keyboard terlihat (outline mentega) dan memicu efek yang sama dengan hover.
- Dek tidak wajib untuk memahami isi: section Karya memuat link yang sama.
- Rotasi ikut-kursor dekoratif; tidak ada informasi yang hanya muncul lewat gerak.

## 8. Halaman proyek — tata letak

- **Gaya gelap yang sama dengan beranda:** latar tinta, panel `--permukaan-1`, aksen mentega, navbar gelap. Hanya **kartu spesimen** (palet dan font proyek) yang berlatar kertas, supaya warna proyek tampil apa adanya; screenshot tampil di bingkai perangkat atau frame berlatar permukaan.
- Urutan: header → Ringkasan → Konteks → Proses → Design system → Keputusan penting → Hasil → Proyek berikutnya.
- **Header:** H1 nama proyek (Anybody, `wdth` 150 → 72) → label jenis proyek (teks kecil) → baris meta (peran · tools · tahun) → mockup laptop + HP besar (ARKANA: laptop saja, karena desainnya desktop 1440 dan versi mobile di luar scope proyeknya). Tidak ada eyebrow di atas H1. Gambar header tidak lazy.
- **Ringkasan:** masalah → solusi → hasil dalam 2–3 kalimat + 3 angka besar (§5.13).
- Isi: kolom teks 5–6/12 bergantian dengan gambar 6–7/12 atau gambar lebar penuh; tidak ada dinding teks lebih dari 3 paragraf berturut-turut tanpa gambar.
- Setiap screenshot diberi caption singkat (teks kecil, garis): "beranda · 1440px".
- **Design system:** palet (klik = salin hex) dan spesimen font proyek di atas kartu kertas; contoh components sebagai screenshot/potongan (ARKANA: potongan halaman Components, bukan gambar utuh setinggi puluhan ribu piksel).
- **Hasil:** angka dari dokumen proyek (tabel), lalu tombol Live demo / Lihat prototype (mentega) + Repo GitHub (secondary on-dark), lalu catatan kejujuran (proyek fiktif/konsep).
- **Proyek berikutnya:** kartu besar permukaan-1 ke proyek lainnya.

## 9. Gambar & aset

- Screenshot: WebP + fallback JPG, `srcset` 640/1024/1600/2400 (dek hero 480/640/800/1200), lazy kecuali di layar pertama.
- Foto profil: profil-depan dipotong (latar transparan) + profil-wisuda; di beranda tampil hitam-putih di atas permukaan-2; hover desktop → warna asli muncul perlahan.
- Open Graph image 1200×630 per halaman: beranda = nama dalam Anybody (wdth 72, wght 820) di atas tinta + potongan dek; halaman proyek = nama proyek dalam Anybody (wdth 72, wght 820) di atas tinta + screen proyek.

## 10. Aksesibilitas (wajib)

- Satu H1 per halaman, urutan heading benar, `lang="id"`, skip link.
- Fokus keyboard terlihat: outline 2px mentega di latar gelap, tinta di dalam kartu spesimen kertas, offset 3px.
- Section yang di-pin tidak boleh menjebak keyboard: setiap elemen yang difokus harus terlihat di layar.
- Target sentuh ≥ 44×44. Teks isi 17px; teks kecil 14px hanya untuk meta.
- Semua interaksi (dek hero, slider, salin hex, tilt, frame scroll) punya padanan keyboard atau tidak wajib untuk memahami isi.

## 11. Hindari

- Font: Inter, Poppins, Montserrat, Satoshi, Clash Display, Geist, Instrument Serif, Space Grotesk, Switzer (Switzer, Space Grotesk, Inter, dan JetBrains Mono boleh tampil hanya sebagai spesimen proyek, §5.7).
- Kobalt atau abu sebagai teks di latar gelap (kontras < 3:1).
- Gradasi ungu-biru, latar navy + neon, glassmorphism, efek kilau/partikel, kursor kustom yang menggantikan kursor asli.
- Teks kapital renggang, emoji sebagai ikon, "Hi, I'm…", copy generik ("passionate designer", "pengalaman tak terlupakan").
- Terjemahan kaku untuk istilah teknis ("sistem desain", "aksesibilitas" sebagai nama kategori Lighthouse, "Praktik terbaik"; lihat §12).
- Eyebrow / label mono di atas judul (`desainer ui/ux · indonesia` di atas H1, dst.).
- Penomoran section bergaya "0X / nama" (`01 / karya`, `02 / proses`).
- Anybody di luar empat tempatnya (nama hero, H2 section beranda, nama proyek di kartu Karya, H1 halaman proyek), mis. untuk H3, angka, label, atau tombol.
- WebGL/Three.js untuk hero (dek dibuat dengan CSS 3D); font dari CDN pihak ketiga.
- Logo klien, testimoni, angka, atau penghargaan karangan.
- Mockup perangkat bermerek (logo Apple, dsb.).

## 12. Bahasa

- **Kalimat dalam bahasa Indonesia; istilah teknis tetap bahasa Inggris**, ditulis seperti di dunia kerja: UI/UX design, web development, user-centered, user needs, interface, design system, components, variants, tokens, responsive, prototype, wireframe, landing page, live demo, case study, screen, mobile, build, lint, Performance, Accessibility, Best Practices, SEO.
- Nama kategori Lighthouse selalu dalam bahasa Inggris dengan huruf kapital seperti di laporannya: **Performance · Accessibility · Best Practices · SEO** ("skor Accessibility 100", bukan "skor aksesibilitas 100").
- Langkah proses di beranda: **Audit · Design System · Build · Testing**.
- Caption gambar memakai "screen", bukan "layar"/"screenshot" ("4 screen dari 2 proyek", "beranda · 1440px").
- Kata Indonesia yang sudah wajar tetap dipakai: halaman, tombol, warna, kartu, HP, palet, proyek, keputusan.
- Istilah Inggris tidak dimiringkan dan tidak diberi tanda kutip; imbuhan Indonesia ditulis dengan tanda hubung bila perlu (me-rebrand).

## 13. Changelog
- v1.5 (2026-12-08): **seluruh situs gelap**: halaman proyek memakai gaya beranda (tinta, permukaan, mentega); hanya kartu spesimen palet/font yang berlatar kertas (fokus tinta). Kobalt tidak dipakai; garis bantu dihapus. Anybody naik ke **empat tempat** (+ H1 halaman proyek, wght 820, `clamp(56px, 10vw, 144px)`, `wdth` 150 → 72 saat dibuka); H2 halaman proyek Familjen 500. §5.4 bingkai perangkat permukaan-2 + frame scroll untuk screen penuh; §5.13 angka ringkasan menghitung naik; §8 ditulis ulang (urutan isi halaman proyek); §9 OG halaman proyek Anybody di atas tinta + screen. Fallback metrik Familjen (Arial size-adjust); hero desktop minimal setinggi layar (CLS). **§12 Bahasa baru**: kalimat Indonesia, istilah teknis Inggris (proses: Audit · Design System · Build · Testing; cincin: Performance · Accessibility · Best Practices · SEO). Lead boleh menyorot kata kunci dengan mentega + 600.
- v1.4 (2026-12-08): **beranda gelap seluruhnya** (tinta + token baru `--permukaan-1` #1C1C1A, `--permukaan-2` #24241F, kontras dihitung); kobalt tidak dipakai di beranda; teks sekunder beranda memakai `--garis`; navbar beranda selalu gelap; garis bantu hanya di halaman proyek. Anybody naik jadi display **dua level**: nama hero + H2 section (wdth 72, wght 800, `clamp(48px, 7vw, 112px)`, lh 0.9), plus nama proyek di kartu Karya. Gerakan tanda tangan `wdth` 150 → 72 untuk setiap H2. §5.3 kartu proyek bertumpuk + tilt + lencana; §5.8 Proses 4 panel artefak horizontal (pin); §5.9 cincin skor; §5.10 Kontak "Ayo bikin websitemu."; §5.12 dek foto Tentang; §6 tabel gerak baru; §7.2 fase 3 tanpa perubahan latar, mendarat di kartu proyek. §11 diperbarui.
- v1.3 (2026-12-08): konsep hero diganti dari "Token menyusun antarmuka" (Three.js) ke **"Dek karya 3D"** (CSS 3D + GSAP): §7 ditulis ulang total (isi, storyboard 3 fase, versi HP, reduced-motion, performa, aksesibilitas). Font display Panchang (Fontshare) → Anybody variabel, di-host sendiri, wdth 72 · wght 820, `clamp(56px, 11vw, 176px)`, lh 0.86. Hero berlatar tinta; tabel warna per area + ritme section; navbar dua keadaan; varian tombol on-dark. Semua rencana Three.js/WebGL dihapus.
- v1.2 (2026-12-08): tipografi ditata ulang. Panchang 500 hanya untuk nama di hero, `clamp(48px, 7vw, 104px)`; semua H1/H2/judul Kontak pakai Familjen 500; skala ukuran ±1,25 sebagai token (`--step--1`…`--step-5`); teks kecil Familjen 14px abu menggantikan label mono; Fragment Mono hanya data di halaman proyek. Peran "Desainer UI/UX" di bawah nama. Hapus eyebrow dan label pojok section. Garis bantu tinggal tepi kiri/kanan (di tengah gutter). Token baru `--kertas-redup`; semua warna CSS wajib lewat token. Kartu proyek: laptop ±85%, label tanpa nomor urut. §11 ditambah.
- v1.1 (2026-12-07): kontak lewat email; FAB WhatsApp diganti blok kontak dengan tombol Kirim/Salin email.
- v1.0 (2026-12-07): dokumen awal.
