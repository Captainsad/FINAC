import type { Metadata } from "next";
import Link from "next/link";
import MortgageCalculator from "./MortgageCalculator";
import AdSlot from "@/components/AdSlot";
import { calculators } from "@/lib/calculators";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

export const metadata: Metadata = {
  title: "Mortgage Repayment Calculator \u2014 Monthly Payment & Amortization",
  description:
    "Free mortgage calculator for the US & UK. See your monthly repayment, total interest, payoff date and a full amortization schedule, with extra-payment what-ifs.",
  alternates: { canonical: "/mortgage-calculator" },
  openGraph: {
    title: "Mortgage Repayment Calculator (US & UK)",
    description:
      "Monthly payment, total interest and a full amortization schedule.",
    url: `${SITE_URL}/mortgage-calculator`,
  },
};

const faqs = [
  {
    q: "How is my monthly mortgage payment calculated?",
    a: "It uses the standard amortizing-loan formula, which sets a fixed payment so the balance reaches zero at the end of the term. Early on, most of each payment is interest; as the balance falls, more of each payment goes to principal.",
  },
  {
    q: "Does making extra payments really save money?",
    a: "Yes. Any amount above your scheduled payment goes straight to the principal, which lowers the balance that interest is charged on. The calculator shows exactly how much interest and how many months you would save.",
  },
  {
    q: "What is in the amortization schedule?",
    a: "A year-by-year breakdown showing how much of your payments went to interest versus principal, and the balance remaining at the end of each year.",
  },
  {
    q: "Is this accurate for UK mortgages?",
    a: "It models a standard capital-and-interest (repayment) mortgage, which matches most US and UK fixed-style loans. It does not include lender fees, insurance or taxes, and it assumes a constant rate, so treat the result as a close estimate rather than a formal quote.",
  },
];

export default function MortgagePage() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Mortgage Repayment Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    url: `${SITE_URL}/mortgage-calculator`,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Mortgage Calculator",
        item: `${SITE_URL}/mortgage-calculator`,
      },
    ],
  };

  const related = calculators
    .filter((c) => c.slug !== "mortgage-calculator")
    .slice(0, 6);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <nav className="pt-6 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand">
          Home
        </Link>
        <span className="px-1">/</span>
        <span className="text-slate-700">Mortgage Calculator</span>
      </nav>

      <header className="pt-4">
        <h1 className="text-3xl font-bold text-ink sm:text-4xl">
          Mortgage Repayment Calculator
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Enter your loan amount, interest rate and term to see your monthly
          payment, the total interest you&rsquo;ll pay, and a full
          month-by-month breakdown. Add an extra monthly payment to see how much
          interest and time you could save.
        </p>
      </header>

      {/* Ad slot A — after the intro, before the tool (never above the H1) */}
      <AdSlot label="Leaderboard" minHeight={120} />

      {/* The interactive tool */}
      <MortgageCalculator />

      {/* Ad slot B — directly after results: highest viewability on the page */}
      <AdSlot label="In-content rectangle" minHeight={280} />

      {/* Supporting content — makes the page genuinely useful and non-thin,
          which both SEO and ad-network reviewers reward. */}
      <section className="space-y-4 py-8 leading-relaxed text-slate-700">
        <h2 className="text-2xl font-bold text-ink">
          How the mortgage calculator works
        </h2>
        <p>
          A repayment mortgage is paid off in equal monthly installments over a
          fixed term. Each payment covers the interest charged that month on the
          outstanding balance, and whatever is left reduces the balance itself.
          Because the balance is highest at the start, early payments are mostly
          interest; as you chip away at the balance, a growing share of each
          payment goes to principal. This shifting split is what the
          amortization schedule shows.
        </p>
        <p>
          Overpaying accelerates that process. Because interest is always
          charged on the remaining balance, every extra dollar or pound you pay
          now removes all the future interest that balance would have generated.
          That is why even a small, consistent overpayment can cut years off a
          loan &mdash; the calculator&rsquo;s savings box quantifies it for your
          numbers.
        </p>
        <p>
          Two things the tool deliberately leaves out: lender fees (arrangement,
          valuation, closing costs) and ongoing costs like property tax,
          buildings insurance or, in the US, PMI. Add those separately when you
          budget. It also assumes a single fixed rate for the whole term, so if
          you are on a UK fixed-then-variable deal, treat the figure as the
          best-case cost while the fixed rate lasts.
        </p>

        <h2 className="text-2xl font-bold text-ink">Worked example</h2>
        <p>
          On a {"$"}350,000 loan at 5.5% over 30 years, the monthly payment is
          about {"$"}1,987. Over the full term you&rsquo;d repay roughly{" "}
          {"$"}365,400 in interest &mdash; more than the amount you borrowed.
          Add {"$"}200 a month and you clear the mortgage around 5&frac12; years
          early and save roughly {"$"}83,000 in interest. Try your own figures
          above to see the exact numbers.
        </p>
      </section>

      {/* FAQ — content matches the FAQPage schema emitted above */}
      <section className="py-6">
        <h2 className="text-2xl font-bold text-ink">
          Frequently asked questions
        </h2>
        <dl className="mt-4 space-y-4">
          {faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <dt className="font-semibold text-ink">{f.q}</dt>
              <dd className="mt-2 text-sm text-slate-600">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Related calculators — internal linking lifts SEO and session depth */}
      <section className="py-8">
        <h2 className="text-2xl font-bold text-ink">Related calculators</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {related.map((c) => (
            <Link
              key={c.slug}
              href={c.live ? `/${c.slug}` : "/#calculators"}
              className={`rounded-lg border border-slate-200 bg-white p-3 text-sm transition hover:border-brand ${
                c.live ? "" : "opacity-60"
              }`}
            >
              <span className="mr-2" aria-hidden>
                {c.emoji}
              </span>
              {c.short}
            </Link>
          ))}
        </div>
      </section>

      <p className="mb-10 rounded-lg bg-amber-50 p-4 text-xs text-amber-800">
        <strong>Disclaimer:</strong> This tool provides estimates for
        illustration only and is not financial advice. Actual payments depend on
        your lender&rsquo;s terms, fees, taxes and insurance. See our{" "}
        <Link href="/disclaimer" className="underline">
          full disclaimer
        </Link>
        .
      </p>
    </>
  );
}
