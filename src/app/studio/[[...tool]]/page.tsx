"use client";

import { NextStudio } from "next-sanity/studio";
import Link from "next/link";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
            Sanity Belum Dikonfigurasi
          </div>
          <h1 className="text-xl font-bold text-slate-900">
            Setup Sanity Studio
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Untuk mengaktifkan Sanity Studio, buat project gratis di{" "}
            <a
              href="https://www.sanity.io/manage"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-700 underline font-medium"
            >
              sanity.io/manage
            </a>
            , lalu isi{" "}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">
              NEXT_PUBLIC_SANITY_PROJECT_ID
            </code>{" "}
            dan{" "}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">
              NEXT_PUBLIC_SANITY_DATASET
            </code>{" "}
            di file{" "}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">
              .env.local
            </code>{" "}
            (atau di Vercel Environment Variables).
          </p>
          <div className="pt-2 flex gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-800 transition"
            >
              Kembali ke Beranda
            </Link>
            <Link
              href="/update-stok"
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100 transition"
            >
              Lihat Halaman Update Stok
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
