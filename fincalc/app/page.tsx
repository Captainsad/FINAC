import Link from "next/link";
import { calculators } from "@/lib/calculators";
import CalculatorCard from "@/components/CalculatorCard";
import AdSlot from "@/components/AdSlot";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

const features: [string, string][] = [
  [
    "Transparent math",
    "Every result shows the full breakdown \u2014 no black boxes. See exactly where your money goes.",
  ],
  [
    "US & UK aware",
    "Switch between $ and \u00A3 and the conventions that match each market.",
  ],
  [
    "Private by design",
    "Calculations run in your browser. We never store the numbers you type.",
  ],
];

export default function HomePage() {
  const flagship = calculators[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FinCalc",
    url: SITE_URL,
    description:
      "Free personal finance calculators for the US and UK: mortgages, loans, savings and pay.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="py-12 text-center sm:py-16">
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Free personal finance calculators for the US &amp; UK
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Fast, accurate, no sign-up. Work out mortgage repayments, loan costs,
          savings growth and more &mdash; with full breakdowns you can actually use.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`/${flagship.slug}`}
            className="rounded-lg bg-brand px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Open the Mortgage Calculator
          </Link>
          <Link
            href="#calculators"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-brand"
          >
            Browse all tools
          </Link>
        </div>
      </section>

      {/* Ad slot A — responsive leaderboard, below the hero (never above the H1) */}
      <AdSlot label="Leaderboard" minHeight={120} />

      {/* Calculator grid */}
      <section id="calculators" className="scroll-mt-20 py-8">
        <h2 className="text-2xl font-bold text-ink">All calculators</h2>
        <p className="mt-1 text-slate-600">
          Ten money tools, each with a full breakdown and worked examples.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((c) => (
            <CalculatorCard key={c.slug} calc={c} />
          ))}
        </div>
      </section>

      {/* Ad slot B — in-content rectangle, after the user has engaged */}
      <AdSlot label="In-content" minHeight={280} />

      {/* Trust / value section — unique content supports E-E-A-T and keeps the
          homepage from being "thin" for ad-network review. */}
      <section className="py-10">
        <h2 className="text-2xl font-bold text-ink">Why FinCalc?</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {features.map(([t, d]) => (
            <div
              key={t}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <h3 className="font-semibold text-ink">{t}</h3>
              <p className="mt-2 text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
