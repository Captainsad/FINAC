import Link from "next/link";
import type { CalculatorMeta } from "@/lib/calculators";

export default function CalculatorCard({ calc }: { calc: CalculatorMeta }) {
  const inner = (
    <div
      className={`group flex h-full flex-col rounded-xl border p-5 transition ${
        calc.live
          ? "border-slate-200 bg-white hover:border-brand hover:shadow-md"
          : "border-slate-200 bg-slate-100/60"
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl" aria-hidden>
          {calc.emoji}
        </span>
        <h3 className="font-semibold text-ink">{calc.short}</h3>
        {!calc.live && (
          <span className="ml-auto rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-medium uppercase text-slate-500">
            Soon
          </span>
        )}
      </div>
      <p className="mt-3 flex-1 text-sm text-slate-600">{calc.description}</p>
      <span
        className={`mt-4 text-sm font-semibold ${
          calc.live ? "text-brand group-hover:underline" : "text-slate-400"
        }`}
      >
        {calc.live ? "Open calculator \u2192" : "Coming soon"}
      </span>
    </div>
  );

  return calc.live ? (
    <Link href={`/${calc.slug}`} className="h-full">
      {inner}
    </Link>
  ) : (
    <div className="h-full">{inner}</div>
  );
}
