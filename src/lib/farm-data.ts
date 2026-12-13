import { isSanityConfigured } from "@/sanity/env";
import { client } from "@/sanity/lib/client";

export type StockStatus = "tersedia" | "terbatas" | "habis";

export interface StockItem {
  _id: string;
  title: string;
  category: "benih_lele" | "konsumsi_lele" | "benih_nila" | "olahan";
  sizeLabel: string;
  quantity: number;
  unit: "ekor" | "kg" | "pack";
  price?: number;
  status: StockStatus;
  notes?: string;
  sortOrder?: number;
  _updatedAt?: string;
}

export interface FarmProfile {
  name: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
  mapsUrl: string;
  address: string;
  operatingHours: string;
  cpibNote: string;
  cpibImageUrl?: string | null;
  gallery?: Array<{
    url: string;
    caption?: string;
  }>;
}

export const DEFAULT_FARM_PROFILE: FarmProfile = {
  name: "Budidaya Lele Sangkuriang Bandung (familyfarm_bbdg)",
  tagline:
    "Pembenihan & Pembesaran Lele Sangkuriang Bersertifikat CPIB KKP di Bandung",
  description:
    "Berdiri sejak 2019 dengan 16 kolam budidaya terbuka. Kami berfokus pada kualitas benih lele dan nila yang seragam, kuat beradaptasi, serta diberi pakan pelet bersertifikat KKP (bebas pakan ilegal/limbah).",
  whatsappNumber: "0895343638285",
  mapsUrl: "https://maps.app.goo.gl/Mg1SBEQ6NwM2vBjt7",
  address:
    "Area Bojongsoang & Kab. Bandung (melayani Bojongsoang, Baleendah, Margaahayu, Cibiru, Kota Bandung, Bandung Barat & Sumedang)",
  operatingHours:
    "Setiap hari, 08.00 – 17.00 WIB (Konfirmasi via WhatsApp sebelum datang)",
  cpibNote:
    "Bersertifikat CPIB (Cara Pembesaran Ikan yang Baik) dari KKP — diperbarui tiap 2 tahun",
  cpibImageUrl: null,
  gallery: [],
};

export const DEFAULT_STOCK_ITEMS: StockItem[] = [
  {
    _id: "demo-benih-3cm",
    title: "Benih Lele Sangkuriang",
    category: "benih_lele",
    sizeLabel: "Ukuran 3 cm",
    quantity: 12000,
    unit: "ekor",
    price: 0,
    status: "tersedia",
    notes: "Hasil sortir jola 2 mingguan, ukuran seragam & kolam terbuka.",
    sortOrder: 1,
  },
  {
    _id: "demo-benih-4cm",
    title: "Benih Lele Sangkuriang",
    category: "benih_lele",
    sizeLabel: "Ukuran 4 cm",
    quantity: 8500,
    unit: "ekor",
    price: 0,
    status: "tersedia",
    notes: "Kawin alami, benih kuat dan tahan perubahan suhu.",
    sortOrder: 2,
  },
  {
    _id: "demo-benih-5cm",
    title: "Benih Lele Sangkuriang",
    category: "benih_lele",
    sizeLabel: "Ukuran 5 cm",
    quantity: 3000,
    unit: "ekor",
    price: 0,
    status: "terbatas",
    notes: "Stok menipis, harap konfirmasi via WhatsApp sebelum ke kolam.",
    sortOrder: 3,
  },
  {
    _id: "demo-konsumsi-lele",
    title: "Lele Konsumsi (Pembesaran)",
    category: "konsumsi_lele",
    sizeLabel: "7–9 ekor / kg",
    quantity: 0,
    unit: "kg",
    price: 0,
    status: "habis",
    notes: "Pakan pelet tersertifikasi KKP, daging bersih & tidak bau tanah.",
    sortOrder: 4,
  },
  {
    _id: "demo-benih-nila",
    title: "Benih Ikan Nila",
    category: "benih_nila",
    sizeLabel: "Ukuran Bibit",
    quantity: 4000,
    unit: "ekor",
    price: 0,
    status: "tersedia",
    notes: "Tersedia dari kolam pembenihan khusus nila.",
    sortOrder: 5,
  },
];

export function formatWhatsAppUrl(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  const normalized = digits.startsWith("0")
    ? `62${digits.slice(1)}`
    : digits.startsWith("62")
      ? digits
      : `62${digits}`;

  const base = `https://wa.me/${normalized}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export async function getFarmData(): Promise<{
  profile: FarmProfile;
  stocks: StockItem[];
  source: "sanity" | "default";
}> {
  if (!isSanityConfigured || !client) {
    return {
      profile: DEFAULT_FARM_PROFILE,
      stocks: DEFAULT_STOCK_ITEMS,
      source: "default",
    };
  }

  try {
    const [profileDoc, stockDocs] = await Promise.all([
      client.fetch(
        `*[_type == "farmProfile"][0]{
          name,
          tagline,
          description,
          whatsappNumber,
          mapsUrl,
          address,
          operatingHours,
          cpibNote,
          "cpibImageUrl": cpibImage.asset->url,
          "gallery": gallery[]{
            "url": asset->url,
            caption
          }
        }`
      ),
      client.fetch(
        `*[_type == "stockItem"] | order(sortOrder asc, title asc){
          _id,
          title,
          category,
          sizeLabel,
          quantity,
          unit,
          price,
          status,
          notes,
          sortOrder,
          _updatedAt
        }`
      ),
    ]);

    const profile: FarmProfile = profileDoc
      ? {
          ...DEFAULT_FARM_PROFILE,
          ...profileDoc,
          whatsappNumber:
            profileDoc.whatsappNumber || DEFAULT_FARM_PROFILE.whatsappNumber,
          mapsUrl: profileDoc.mapsUrl || DEFAULT_FARM_PROFILE.mapsUrl,
        }
      : DEFAULT_FARM_PROFILE;

    const stocks: StockItem[] =
      Array.isArray(stockDocs) && stockDocs.length > 0
        ? stockDocs
        : DEFAULT_STOCK_ITEMS;

    return {
      profile,
      stocks,
      source: "sanity",
    };
  } catch (error) {
    console.error("Failed to fetch from Sanity:", error);
    return {
      profile: DEFAULT_FARM_PROFILE,
      stocks: DEFAULT_STOCK_ITEMS,
      source: "default",
    };
  }
}
