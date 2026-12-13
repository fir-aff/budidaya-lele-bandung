import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://budidaya-lele-bandung.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Budidaya Lele Sangkuriang Bandung (familyfarm_bbdg) | Benih & Lele Bersertifikat CPIB",
    template: "%s | Budidaya Lele Sangkuriang Bandung",
  },
  description:
    "Jual benih lele sangkuriang, lele konsumsi, dan benih nila di Bandung (area Bojongsoang, Baleendah, Cibiru). Bersertifikat CPIB KKP, pakan pelet resmi, pemijahan alami, cek stok live sebelum datang.",
  keywords: [
    "Budidaya Lele Sangkuriang Bandung",
    "familyfarm_bbdg",
    "jual benih lele bandung",
    "bibit lele sangkuriang bojongsoang",
    "peternak lele bandung",
    "lele bersertifikat CPIB KKP",
    "benih lele seragam bandung",
  ],
  openGraph: {
    title:
      "Budidaya Lele Sangkuriang Bandung (familyfarm_bbdg) — Cek Stok Live",
    description:
      "Cek ketersediaan stok benih lele sangkuriang & nila secara live sebelum datang ke kolam. Bersertifikat CPIB KKP, pakan pelet resmi, dan ukuran seragam.",
    type: "website",
    locale: "id_ID",
    siteName: "Budidaya Lele Sangkuriang Bandung",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakartaSans.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
