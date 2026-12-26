import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FinCalc \u2014 Free Mortgage, Loan & Savings Calculators (US & UK)",
    template: "%s | FinCalc",
  },
  description:
    "Free, accurate personal finance calculators for the US and UK. Work out mortgage repayments, loan costs, take-home pay, savings growth and more \u2014 no sign-up.",
  keywords: [
    "mortgage calculator",
    "loan calculator",
    "amortization calculator",
    "mortgage repayment calculator",
    "personal finance calculator",
    "UK mortgage calculator",
  ],
  applicationName: "FinCalc",
  openGraph: {
    type: "website",
    siteName: "FinCalc",
    url: SITE_URL,
    title: "FinCalc \u2014 Free Personal Finance Calculators (US & UK)",
    description:
      "Fast, accurate calculators for mortgages, loans, savings and pay.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pubId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  return (
    <html lang="en">
      <head>
        {/* ====================================================================
            GOOGLE ADSENSE LIBRARY
            1. Apply for AdSense and get your publisher ID (ca-pub-XXXXXXXX).
            2. Set NEXT_PUBLIC_ADSENSE_CLIENT in .env.local / your Vercel env.
            3. This loads the AdSense script once for every page. Individual
               ad units are rendered by <AdSlot /> (see /components/AdSlot.tsx).
           ==================================================================== */}
        {pubId ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${pubId}`}
            crossOrigin="anonymous"
          />
        ) : null}

        {/* ====================================================================
            CONSENT MANAGEMENT PLATFORM (CMP) — REQUIRED FOR UK/EEA TRAFFIC
            Google's EU user consent policy requires a Google-certified CMP
            before personalised ads render to UK/EEA users. Drop your CMP
            loader snippet here (Google's own CMP, Cookiebot, Quantcast, etc.).
           ==================================================================== */}
      </head>
      <body>
        <Header />
        <main className="mx-auto w-full max-w-5xl px-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
