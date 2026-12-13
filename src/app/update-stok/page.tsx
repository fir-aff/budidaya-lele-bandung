"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Fish,
  Lock,
  Save,
  AlertCircle,
} from "lucide-react";
import type { StockItem, StockStatus } from "@/lib/farm-data";

export default function QuickStockUpdatePage() {
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const [stocks, setStocks] = useState<StockItem[]>([]);
  const [canWrite, setCanWrite] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function loadStocks() {
    const res = await fetch("/api/stock", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    setStocks(data.stocks || []);
    setCanWrite(Boolean(data.canWrite));
  }

  useEffect(() => {
    if (unlocked) {
      loadStocks();
    }
  }, [unlocked]);

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setLoading(true);
    try {
      const res = await fetch("/api/stock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin, action: "verify" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "PIN tidak valid.");
        return;
      }
      setCanWrite(Boolean(data.canWrite));
      setUnlocked(true);
    } catch {
      setAuthError("Terjadi kesalahan jaringan.");
    } finally {
      setLoading(false);
    }
  }

  function updateLocalItem(
    id: string,
    field: keyof StockItem,
    value: string | number
  ) {
    setStocks((prev) =>
      prev.map((item) => {
        if (item._id !== id) return item;
        const updated = { ...item, [field]: value };
        if (field === "status" && value === "habis") {
          updated.quantity = 0;
        }
        return updated;
      })
    );
  }

  async function handleSaveItem(item: StockItem) {
    setFeedback(null);
    setSavingId(item._id);
    try {
      const res = await fetch("/api/stock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          id: item._id,
          quantity: item.quantity,
          status: item.status,
          price: item.price ?? 0,
          notes: item.notes ?? "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: data.error || "Gagal menyimpan.",
        });
        return;
      }
      setFeedback({
        type: "success",
        message: `Stok "${item.title} (${item.sizeLabel})" berhasil diperbarui!`,
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Gagal terhubung ke server.",
      });
    } finally {
      setSavingId(null);
    }
  }

  if (!unlocked) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">
                Update Stok Cepat
              </h1>
              <p className="text-xs text-slate-500">
                Khusus pemilik peternakan
              </p>
            </div>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label
                htmlFor="pin"
                className="block text-sm font-medium text-slate-700"
              >
                Masukkan PIN Pengelola
              </label>
              <input
                id="pin"
                type="password"
                inputMode="numeric"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Contoh: 123456"
                required
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base tracking-widest focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>

            {authError && (
              <p className="text-xs font-medium text-rose-600">{authError}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-700 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-60"
            >
              {loading ? "Memeriksa..." : "Masuk"}
            </button>
          </form>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-emerald-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke halaman utama
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-white">
              <Fish className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-900">
                Update Stok Cepat
              </h1>
              <p className="text-xs text-slate-500">familyfarm_bbdg</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/studio"
              className="text-xs font-medium text-slate-600 hover:text-emerald-700"
            >
              Buka Studio
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Lihat Web
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6 space-y-4">
        {!canWrite && (
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">Mode Demo (Read-Only)</p>
              <p className="mt-0.5 leading-relaxed">
                Untuk menyimpan perubahan langsung ke database, isi{" "}
                <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> dan{" "}
                <code>SANITY_API_WRITE_TOKEN</code> di file{" "}
                <code>.env.local</code> atau Vercel Environment Variables.
              </p>
            </div>
          </div>
        )}

        {feedback && (
          <div
            className={`flex items-center gap-2 rounded-xl border p-3.5 text-sm font-medium ${
              feedback.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <div className="space-y-4">
          {stocks.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-slate-900">{item.title}</h2>
                  <p className="text-xs font-medium text-emerald-700">
                    {item.sizeLabel}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Status
                  </label>
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateLocalItem(
                        item._id,
                        "status",
                        e.target.value as StockStatus
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="tersedia">Tersedia</option>
                    <option value="terbatas">Stok Terbatas</option>
                    <option value="habis">Habis</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Perkiraan Jumlah ({item.unit})
                  </label>
                  <input
                    type="number"
                    min={0}
                    disabled={item.status === "habis"}
                    value={item.quantity}
                    onChange={(e) =>
                      updateLocalItem(
                        item._id,
                        "quantity",
                        Number(e.target.value)
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono focus:border-emerald-600 focus:outline-none disabled:bg-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Harga (Rp, 0 = tanya WA)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={item.price ?? 0}
                    onChange={(e) =>
                      updateLocalItem(item._id, "price", Number(e.target.value))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Catatan Singkat
                </label>
                <input
                  type="text"
                  value={item.notes ?? ""}
                  onChange={(e) =>
                    updateLocalItem(item._id, "notes", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => handleSaveItem(item)}
                disabled={savingId === item._id || !canWrite}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
              >
                <Save className="h-4 w-4" />
                {savingId === item._id
                  ? "Menyimpan..."
                  : canWrite
                    ? "Simpan Perubahan"
                    : "Simpan (Butuh Koneksi Sanity)"}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
