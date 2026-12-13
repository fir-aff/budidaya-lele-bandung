import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import {
  Award,
  CheckCircle2,
  Clock,
  Droplets,
  ExternalLink,
  Fish,
  MapPin,
  MessageCircle,
  PackageCheck,
  Ruler,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  formatWhatsAppUrl,
  getFarmData,
  type StockItem,
  type StockStatus,
} from "@/lib/farm-data";

const STATUS_STYLES: Record<
  StockStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  tersedia: {
    label: "Tersedia",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    dotClass: "bg-emerald-500",
  },
  terbatas: {
    label: "Stok Terbatas",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    dotClass: "bg-amber-500",
  },
  habis: {
    label: "Habis",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    dotClass: "bg-rose-500",
  },
};

const CATEGORY_LABELS: Record<StockItem["category"], string> = {
  benih_lele: "Pembenihan Lele",
  konsumsi_lele: "Pembesaran Lele",
  benih_nila: "Pembenihan Nila",
  olahan: "Olahan Lele",
};

function formatRupiah(amount?: number) {
  if (!amount || amount <= 0) return "Konfirmasi via WA";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export async function LiveFarmContent() {
  await connection();
  const { profile, stocks, source } = await getFarmData();

  const mainWaUrl = formatWhatsAppUrl(
    profile.whatsappNumber,
    "Halo Pak, saya melihat informasi stok dari website Budidaya Lele Sangkuriang Bandung (familyfarm_bbdg). Saya ingin menanyakan ketersediaan benih/ikan."
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: profile.name,
    description: profile.description,
    telephone: profile.whatsappNumber,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bandung",
      addressRegion: "Jawa Barat",
      addressCountry: "ID",
    },
    hasMap: profile.mapsUrl,
    openingHours: "Mo-Su 08:00-17:00",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-sm">
              <Fish className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 sm:text-base">
                Lele Sangkuriang Bandung
              </p>
              <p className="truncate text-xs font-medium text-emerald-700">
                familyfarm_bbdg • CPIB KKP
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#stok"
              className="hidden rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:inline-flex"
            >
              Stok Live
            </a>
            <a
              href="#keunggulan"
              className="hidden rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:inline-flex"
            >
              Keunggulan
            </a>
            <a
              href={mainWaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-800 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat WA</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-teal-900 text-white">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-100 ring-1 ring-emerald-400/30">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                  Tersertifikasi CPIB KKP
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-emerald-50">
                  Berdiri Sejak 2019 • 16 Kolam Terbuka
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {profile.name}
              </h1>

              <p className="text-base leading-relaxed text-emerald-100 sm:text-lg">
                {profile.tagline}. {profile.description}
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href="#stok"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-emerald-50"
                >
                  <PackageCheck className="h-4 w-4 text-emerald-700" />
                  Cek Stok Tersedia Sekarang
                </a>
                <a
                  href={profile.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800/70 px-5 py-3 text-sm font-semibold text-white ring-1 ring-emerald-400/30 transition hover:bg-emerald-800"
                >
                  <MapPin className="h-4 w-4 text-emerald-300" />
                  Buka Lokasi Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Live Stock Section */}
        <section id="stok" className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Info Stok Live
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Ketersediaan Benih &amp; Ikan Saat Ini
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Jumlah stok merupakan perkiraan hasil sortir &amp; sampling
                berkala. Cek ketersediaan di bawah sebelum datang ke kolam.
              </p>
            </div>

            {source === "default" && (
              <span className="inline-flex items-center gap-1.5 self-start rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
                Mode Demo (Belum terhubung Sanity Project ID)
              </span>
            )}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stocks.map((item) => {
              const st = STATUS_STYLES[item.status] ?? STATUS_STYLES.tersedia;
              const itemWaUrl = formatWhatsAppUrl(
                profile.whatsappNumber,
                `Halo Pak, saya lihat di website stok "${item.title} (${item.sizeLabel})" statusnya ${st.label}. Apakah saya bisa tanya/pesan atau datang langsung ke kolam?`
              );

              return (
                <article
                  key={item._id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-emerald-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                        {CATEGORY_LABELS[item.category] ?? "Budidaya"}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${st.badgeClass}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dotClass}`} />
                        {st.label}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-600">
                      {item.sizeLabel}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-sm">
                      <div>
                        <p className="text-xs text-slate-500">Perkiraan Stok</p>
                        <p className="font-mono font-bold text-slate-900">
                          {item.status === "habis" || item.quantity <= 0
                            ? "Habis"
                            : `~${item.quantity.toLocaleString("id-ID")} ${item.unit}`}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Harga</p>
                        <p className="font-semibold text-slate-900">
                          {formatRupiah(item.price)}
                        </p>
                      </div>
                    </div>

                    {item.notes && (
                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {item.notes}
                      </p>
                    )}
                  </div>

                  <a
                    href={itemWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      item.status === "habis"
                        ? "border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                        : "bg-emerald-700 text-white hover:bg-emerald-800"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    {item.status === "habis"
                      ? "Tanya Jadwal Ready"
                      : "Pesan / Janji Datang"}
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* Keunggulan & Trust Section */}
        <section
          id="keunggulan"
          className="border-y border-slate-200 bg-white py-12"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Kenapa Memilih Benih &amp; Lele dari Kami?
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Kami menjaga kualitas budidaya agar petani pembesaran maupun
                pembeli konsumsi mendapatkan ikan yang sehat, seragam, dan
                aman.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Sertifikasi CPIB KKP &amp; Pakan Resmi
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {profile.cpibNote}. Pakan menggunakan pelet bersertifikat
                    KKP—bukan pakan ilegal atau bangkai, sehingga ikan sehat dan
                    dagingnya bersih tidak berbau.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <Ruler className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Ukuran Seragam (Sortir Rutin 2 Minggu)
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Benih disortir setiap 2 minggu dengan jola ukuran khusus (3
                    cm, 4 cm, 5 cm) dan dihitung via sampling berat. Mengurangi
                    kanibalisme dan memudahkan panen serentak.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <Droplets className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Kolam Terbuka &amp; Kawin Alami
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Indukan dipijahkan secara alami dan dibesarkan di kolam
                    terbuka (~100 ekor/m³), membuat benih lebih kuat, imun baik,
                    dan mudah beradaptasi saat dipindah ke kolam pembeli.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    Transparan: Lihat Langsung di Kolam
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    Pembeli baru dipersilakan datang langsung melihat kualitas
                    ikan dan kolam kami sebelum transaksi. Untuk{" "}
                    <em>repeat order</em> bisa langsung pesan via WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            {/* Optional CPIB Certificate or Gallery from Sanity */}
            {(profile.cpibImageUrl ||
              (profile.gallery && profile.gallery.length > 0)) && (
              <div className="mt-8 space-y-4">
                <h3 className="text-lg font-bold text-slate-900">
                  Dokumentasi Kolam &amp; Sertifikasi
                </h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {profile.cpibImageUrl && (
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                      <div className="relative aspect-[4/3] w-full">
                        <Image
                          src={profile.cpibImageUrl}
                          alt="Sertifikat CPIB KKP Budidaya Lele Sangkuriang Bandung"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <p className="p-3 text-xs font-medium text-slate-700">
                        Sertifikat CPIB KKP
                      </p>
                    </div>
                  )}
                  {profile.gallery?.map((img, idx) =>
                    img.url ? (
                      <div
                        key={`${img.url}-${idx}`}
                        className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                      >
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            src={img.url}
                            alt={img.caption || `Foto kolam ${idx + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                        {img.caption && (
                          <p className="p-3 text-xs font-medium text-slate-700">
                            {img.caption}
                          </p>
                        )}
                      </div>
                    ) : null
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Cara Pemesanan & Lokasi */}
        <section id="lokasi" className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Cara Pemesanan &amp; Kunjungan
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Kami melayani pembelian langsung di kolam maupun pemesanan
                pelanggan tetap melalui WhatsApp untuk wilayah Bandung dan
                sekitarnya.
              </p>

              <ol className="space-y-3 pt-2">
                {[
                  "Cek ketersediaan ukuran & stok live di website ini.",
                  "Hubungi kami via WhatsApp untuk konfirmasi jadwal kedatangan atau pesanan.",
                  "Datang ke kolam, lihat kondisi ikan, lalu timbang/sampling sesuai kebutuhan.",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm text-slate-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                Informasi Lokasi &amp; Kontak
              </h3>

              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{profile.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>{profile.operatingHours}</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>WhatsApp: {profile.whatsappNumber}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <a
                  href={mainWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat WhatsApp
                </a>
                <a
                  href={profile.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <ExternalLink className="h-4 w-4" />
                  Rute Google Maps
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/update-stok"
              className="font-medium text-slate-600 hover:text-emerald-700"
            >
              Update Stok Cepat (Pemilik)
            </Link>
            <Link
              href="/studio"
              className="font-medium text-slate-600 hover:text-emerald-700"
            >
              Sanity Studio
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
