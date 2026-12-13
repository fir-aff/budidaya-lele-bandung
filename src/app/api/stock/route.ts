import { NextResponse } from "next/server";
import { isSanityConfigured } from "@/sanity/env";
import { writeClient } from "@/sanity/lib/client";
import {
  DEFAULT_FARM_PROFILE,
  DEFAULT_STOCK_ITEMS,
  getFarmData,
  type StockStatus,
} from "@/lib/farm-data";

const VALID_STATUSES: StockStatus[] = ["tersedia", "terbatas", "habis"];

function isValidPin(pin: unknown): boolean {
  const expectedPin = process.env.ADMIN_PIN || "123456";
  return typeof pin === "string" && pin === expectedPin;
}

export async function GET() {
  const data = await getFarmData();
  return NextResponse.json({
    stocks: data.stocks,
    source: data.source,
    canWrite: Boolean(isSanityConfigured && writeClient),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { pin, action } = body ?? {};

    if (!isValidPin(pin)) {
      return NextResponse.json(
        { error: "PIN salah. Silakan coba lagi." },
        { status: 401 }
      );
    }

    if (action === "verify") {
      return NextResponse.json({
        ok: true,
        canWrite: Boolean(isSanityConfigured && writeClient),
      });
    }

    if (!isSanityConfigured || !writeClient) {
      return NextResponse.json(
        {
          error:
            "Sanity belum terhubung penuh. Pastikan NEXT_PUBLIC_SANITY_PROJECT_ID dan SANITY_API_WRITE_TOKEN sudah diisi di .env.local atau Vercel.",
        },
        { status: 503 }
      );
    }

    const { id, quantity, status, price, notes } = body;

    if (typeof id !== "string" || !id) {
      return NextResponse.json(
        { error: "ID item tidak valid." },
        { status: 400 }
      );
    }

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Status stok tidak valid." },
        { status: 400 }
      );
    }

    const parsedQty = Number(quantity);
    if (!Number.isFinite(parsedQty) || parsedQty < 0) {
      return NextResponse.json(
        { error: "Jumlah stok harus berupa angka 0 atau lebih." },
        { status: 400 }
      );
    }

    const patchData: Record<string, unknown> = {
      quantity: status === "habis" ? 0 : Math.round(parsedQty),
      status,
    };

    if (price !== undefined && price !== null && price !== "") {
      const parsedPrice = Number(price);
      if (Number.isFinite(parsedPrice) && parsedPrice >= 0) {
        patchData.price = Math.round(parsedPrice);
      }
    }

    if (typeof notes === "string") {
      patchData.notes = notes.trim();
    }

    if (id.startsWith("demo-")) {
      const tx = writeClient.transaction();
      tx.createIfNotExists({
        _id: "default-farm-profile",
        _type: "farmProfile",
        name: DEFAULT_FARM_PROFILE.name,
        tagline: DEFAULT_FARM_PROFILE.tagline,
        description: DEFAULT_FARM_PROFILE.description,
        whatsappNumber: DEFAULT_FARM_PROFILE.whatsappNumber,
        mapsUrl: DEFAULT_FARM_PROFILE.mapsUrl,
        address: DEFAULT_FARM_PROFILE.address,
        operatingHours: DEFAULT_FARM_PROFILE.operatingHours,
        cpibNote: DEFAULT_FARM_PROFILE.cpibNote,
      });

      for (const item of DEFAULT_STOCK_ITEMS) {
        tx.createIfNotExists({
          _id: item._id,
          _type: "stockItem",
          title: item.title,
          category: item.category,
          sizeLabel: item.sizeLabel,
          quantity: item.quantity,
          unit: item.unit,
          price: item.price ?? 0,
          status: item.status,
          notes: item.notes ?? "",
          sortOrder: item.sortOrder ?? 1,
        });
      }

      tx.patch(id, (p) => p.set(patchData));
      await tx.commit();
    } else {
      await writeClient.patch(id).set(patchData).commit();
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to update stock:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan stok." },
      { status: 500 }
    );
  }
}
