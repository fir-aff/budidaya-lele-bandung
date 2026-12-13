# Budidaya Lele Sangkuriang Bandung (`familyfarm_bdg`)

Website **Company Profile** dan **Info Stok Live** untuk usaha pembenihan & pembesaran lele serta nila **Budidaya Lele Sangkuriang Bandung (`familyfarm_bdg`)**. Dibangun agar calon pembeli dapat mengecek ketersediaan benih/ikan secara langsung sebelum berkunjung ke kolam atau menghubungi pengelola melalui WhatsApp.

## Fitur Utama

- **Company Profile & Trust Builder (`/`):** Menampilkan profil usaha (berdiri sejak 2019, 16 kolam terbuka), sertifikasi **CPIB KKP**, penggunaan pakan pelet resmi bersertifikat, metode pemijahan alami, serta penyortiran rutin tiap 2 minggu.
- **Info Stok Live (`/#stok`):** Menampilkan ketersediaan benih & ikan per ukuran beserta perkiraan jumlah, status (*Tersedia / Stok Terbatas / Habis*), dan tombol pesan langsung ke WhatsApp.
- **Update Stok Cepat (`/update-stok`):** Halaman admin sederhana ber-PIN yang ramah pengguna HP agar pemilik peternakan dapat memperbarui angka & status stok tanpa langkah rumit.
- **Sanity Studio (`/studio`):** CMS untuk mengelola profil peternakan, galeri foto kolam, foto sertifikat CPIB, dan daftar produk stok.
- **Optimasi SEO Lokal:** Menggunakan Next.js SSR/Partial Prerender, Metadata & Open Graph berbahasa Indonesia, JSON-LD `LocalBusiness`, `sitemap.xml`, dan `robots.txt`.

## Teknologi

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 & Lucide Icons
- **CMS / Data:** Sanity (`next-sanity`, `sanity`)
- **Hosting:** Vercel (Free Tier)

## Menjalankan Secara Lokal

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Konfigurasi Environment Variables:**
   Salin `.env.local.example` menjadi `.env.local`, lalu isi variabel berikut:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_WRITE_TOKEN=your_editor_token
   ADMIN_PIN=123456
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
   > Pastikan `http://localhost:3000` ditambahkan ke **API > CORS origins** (dengan *Allow credentials*) di dashboard `sanity.io/manage`.

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   - Halaman Publik: `http://localhost:3000`
   - Update Stok Cepat: `http://localhost:3000/update-stok`
   - Sanity Studio: `http://localhost:3000/studio`

## Deploy ke Vercel

1. Push repository ini ke GitHub (pastikan `.env.local` tidak ikut ter-commit).
2. Import repository di Vercel dan masukkan seluruh *Environment Variables* di atas pada **Project Settings > Environment Variables** (ganti `ADMIN_PIN` serta `NEXT_PUBLIC_SITE_URL` dengan URL Vercel produksi).
3. Tambahkan URL produksi Vercel ke **CORS origins** di dashboard Sanity.
4. Tautkan URL website ke bio WhatsApp dan profil Google Maps usaha.
