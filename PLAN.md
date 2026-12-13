# Rencana Pengembangan Sistem Website — Budidaya Lele Sangkuriang Bandung (`familyfarm_bbdg`)

Dokumen ini merangkum kebutuhan sistem hasil wawancara dengan pemilik peternakan serta arsitektur teknologi yang disepakati untuk prototipe website.

---

## 1. Profil Usaha (Hasil Wawancara)
- **Nama Usaha (Google Maps):** Budidaya Lele Sangkuriang Bandung (`familyfarm_bbdg`)
- **Berdiri Sejak:** 2019 (skala industri rumahan, 16 kolam)
- **Area Layanan Rutin:** Bandung dan sekitarnya (Bojongsoang, Baleendah, Margaahayu, Cibiru, Kota Bandung, Bandung Barat, Sumedang)
- **Komoditas Utama:**
  - Pembenihan & pembesaran ikan lele (penjualan benih dihitung per ekor, ukuran sortir 3 cm, 4 cm, 5 cm, dst.)
  - Pembenihan ikan nila
  - Olahan lele berbumbu siap goreng (situasional, misalnya saat Ramadan)
- **Keunggulan Usaha (*Trust Points*):**
  - Bersertifikat **CPIB (Cara Pembesaran Ikan yang Baik)** dari KKP (sertifikasi ulang tiap 2 tahun).
  - Menggunakan pakan pelet bersertifikat KKP (bukan pakan ilegal/bangkai/tiren).
  - Pemijahan alami sehingga kualitas benih lebih kuat.
  - Kolam terbuka (kepadatan ~100 ekor/m³), benih lebih tahan perubahan suhu.
  - Penyortiran rutin tiap 2 minggu dengan jola ukuran dan *sampling* berat sehingga ukuran benih seragam.

---

## 2. Masalah & Tujuan Sistem
- **Masalah:** Calon pembeli yang datang dari media sosial (Facebook) atau WhatsApp terkadang tidak terlayani karena stok benih sedang habis. Selain itu, di jual beli ikan banyak calon pembeli baru yang ragu (takut penipuan online) sehingga perlu melihat kredibilitas usaha sebelum datang langsung ke kolam.
- **Tujuan Sistem:**
  1. Menyediakan **Company Profile** yang meyakinkan (*trust builder*) dengan menampilkan sertifikasi CPIB, cara budidaya, dan profil kolam.
  2. Menyediakan informasi **Stok Live** per ukuran agar calon pembeli yang klik link dari bio WhatsApp atau Google Maps bisa langsung tahu stok tersedia/habis.
  3. Mengarahkan calon pembeli ke **WhatsApp** (untuk komunikasi/*repeat order*) atau **Google Maps** (untuk datang langsung melihat ikan).
  4. Tidak membutuhkan sensor/IoT kualitas air (karena pengukuran pH masih cukup manual di awal dan pengamatan harian).

---

## 3. Arsitektur Teknologi & Deploy (Gratis & Nol Maintenance)
- **Frontend & Backend:** Next.js (App Router) + Tailwind CSS (*mobile-first*, cepat dibuka dari HP)
- **CMS / Penyimpanan Data:** **Sanity** (Free Tier — tidak ada *auto-pause*, mendukung upload foto kolam & sertifikat lewat CDN)
- **Hosting & Deploy:** **Vercel** (Free Tier, terhubung ke GitHub)

---

## 4. Fitur yang Akan Dibangun
1. **Halaman Utama (Publik):**
   - Hero section dengan identitas *Budidaya Lele Sangkuriang Bandung (familyfarm_bbdg)*, tombol CTA ke **WhatsApp** & **Google Maps**.
   - **Live Stok Benih & Ikan:** Daftar ukuran (misal 3 cm, 4 cm, 5 cm, lele konsumsi/olahan), perkiraan jumlah stok/status (*Tersedia / Terbatas / Habis*), dan harga/satuan.
   - **Profil & Keunggulan Budidaya:** Penjelasan sertifikasi CPIB KKP, pakan resmi, pemijahan alami, kolam terbuka, dan sortir rutin 2 minggu.
   - **Galeri Foto Kolam & Sertifikat.**
2. **Halaman Admin / Pengelola:**
   - **Sanity Studio (`/studio`):** Untuk mengelola profil, galeri foto, sertifikat, dan data stok.
   - **Update Stok Cepat (`/update-stok`):** Halaman form super simpel ber-PIN agar pemilik (yang mengaku kurang terbiasa dengan teknologi) bisa langsung mengubah angka stok dari HP tanpa langkah rumit.
3. **Optimasi SEO Lokal:**
   - Metadata & Open Graph (tampilan rapi saat link dibagikan di WA/Facebook).
   - `sitemap.xml`, `robots.txt`, dan Structured Data (`LocalBusiness` JSON-LD).
   - Kata kunci lokal (*jual benih lele Bandung*, *bibit lele bersertifikat CPIB Bojongsoang*, *Budidaya Lele Sangkuriang Bandung*).
   - Siap didaftarkan ke **Google Search Console** dan ditautkan ke profil **Google Maps** yang sudah ada.
