import { Suspense } from "react";
import { LiveFarmContent } from "@/components/LiveFarmContent";

function FarmLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50 animate-pulse">
      <div className="h-16 bg-white border-b border-slate-200" />
      <div className="h-72 bg-emerald-900/90" />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 grid gap-4 sm:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-56 rounded-2xl border border-slate-200 bg-white"
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<FarmLoadingSkeleton />}>
      <LiveFarmContent />
    </Suspense>
  );
}
