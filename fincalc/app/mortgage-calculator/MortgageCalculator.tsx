"use client";

import { useMemo, useState } from "react";
import {
  calculateMortgage,
  formatCurrency,
  type Currency,
} from "@/lib/mortgage";

export default function MortgageCalculator() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [principal, setPrincipal] = useState(350000);
  const [rate, setRate] = useState(5.5);
  const [years, setYears] = useState(30);
  const [extra, setExtra] = useState(0);
  const [showSchedule, setShowSchedule] = useState(false);

  const result = useMemo(
    () =>
      calculateMortgage({
        principal,
        annualRate: rate,
        years,
        extraMonthly: extra,
      }),
    [principal, rate, years, extra],
  );

  // Baseline with no extra payment, to show the savings from overpaying.
  const baseline = useMemo(
    () => calculateMortgage({ principal, annualRate: rate, years }),
    [principal, rate, years],
  );

  const interestSaved = baseline.totalInterest - result.totalInterest;
  const monthsSaved = baseline.payoffMonths - result.payoffMonths;

  // Collapse the month-by-month schedule into yearly rows so the DOM stays
  // small (a 360-row table hurts rendering + Core Web Vitals).
  const yearly = useMemo(() => {
    const rows: { year: number; interest: number; principal: number; balance: number }[] = [];
    result.schedule.forEach((r) => {
      const y = Math.ceil(r.month / 12);
      let row = rows[y - 1];
      if (!row) {
        row = { year: y, interest: 0, principal: 0, balance: r.balance };
        rows[y - 1] = row;
      }
      row.interest += r.interest;
      row.principal += r.principal;
      row.balance = r.balance;
    });
    return rows;
  }, [result]);

  const fc = (v: number) => formatCurrency(v, currency);
  const sym = currency === "GBP" ? "\u00A3" : "$";

  return (
    <section className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="grid md:grid-cols-2">
        {/* ---------- Inputs ---------- */}
        <div className="space-y-5 p-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-600">Currency</span>
            <div className="ml-auto inline-flex rounded-lg border border-slate-200 p-0.5">
              {(["USD", "GBP"] as Currency[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`rounded-md px-3 py-1 text-sm font-medium transition ${
                    currency === c ? "bg-brand text-white" : "text-slate-600"
                  }`}
                >
                  {c === "USD" ? "$ USD" : "\u00A3 GBP"}
                </button>
              ))}
            </div>
          </div>

          <Field label="Loan amount" hint={sym}>
            <input
              type="number"
              inputMode="numeric"
              value={principal}
              min={0}
              step={1000}
              onChange={(e) => setPrincipal(Math.max(0, +e.target.value))}
              className="input"
            />
          </Field>

          <Field label={`Interest rate \u2014 ${rate}% APR`}>
            <input
              type="range"
              min={0}
              max={15}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(+e.target.value)}
              className="w-full accent-brand"
              aria-label="Interest rate slider"
            />
            <input
              type="number"
              value={rate}
              min={0}
              max={30}
              step={0.1}
              onChange={(e) => setRate(Math.max(0, +e.target.value))}
              className="input mt-2"
            />
          </Field>

          <Field label={`Term \u2014 ${years} years`}>
            <input
              type="range"
              min={1}
              max={40}
              step={1}
              value={years}
              onChange={(e) => setYears(+e.target.value)}
              className="w-full accent-brand"
              aria-label="Loan term slider"
            />
          </Field>

          <Field label="Extra monthly payment" hint={sym}>
            <input
              type="number"
              inputMode="numeric"
              value={extra}
              min={0}
              step={50}
              onChange={(e) => setExtra(Math.max(0, +e.target.value))}
              className="input"
            />
          </Field>
        </div>

        {/* ---------- Results ---------- */}
        <div className="space-y-4 bg-brand/5 p-6">
          <div>
            <p className="text-sm text-slate-500">Monthly payment</p>
            <p className="text-4xl font-extrabold text-brand">
              {fc(result.monthlyPayment)}
            </p>
            {extra > 0 && (
              <p className="mt-1 text-xs text-slate-500">
                + {fc(extra)} extra = {fc(result.monthlyPayment + extra)}/mo
              </p>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <Stat label="Total interest" value={fc(result.totalInterest)} />
            <Stat label="Total repaid" value={fc(result.totalPaid)} />
            <Stat
              label="Payoff time"
              value={`${Math.floor(result.payoffMonths / 12)}y ${
                result.payoffMonths % 12
              }m`}
            />
            <Stat label="Loan amount" value={fc(principal)} />
          </dl>

          {extra > 0 && interestSaved > 0.5 && (
            <div className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
              Paying {fc(extra)} extra each month saves{" "}
              <strong>{fc(interestSaved)}</strong> in interest and clears the
              loan{" "}
              <strong>
                {Math.floor(monthsSaved / 12)}y {monthsSaved % 12}m
              </strong>{" "}
              early.
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowSchedule((s) => !s)}
            className="text-sm font-semibold text-brand hover:underline"
          >
            {showSchedule ? "Hide" : "Show"} amortization schedule
          </button>
        </div>
      </div>

      {showSchedule && (
        <div className="max-h-96 overflow-auto border-t border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-slate-100 text-slate-600">
              <tr>
                <th className="p-3 font-semibold">Year</th>
                <th className="p-3 font-semibold">Interest</th>
                <th className="p-3 font-semibold">Principal</th>
                <th className="p-3 font-semibold">Balance</th>
              </tr>
            </thead>
            <tbody>
              {yearly.map((r) => (
                <tr key={r.year} className="border-t border-slate-100">
                  <td className="p-3">{r.year}</td>
                  <td className="p-3">{fc(r.interest)}</td>
                  <td className="p-3">{fc(r.principal)}</td>
                  <td className="p-3">{fc(r.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center justify-between text-sm font-medium text-slate-700">
        {label}
        {hint && <span className="text-slate-400">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white p-3">
      <dt className="text-slate-500">{label}</dt>
      <dd className="mt-0.5 font-semibold text-ink">{value}</dd>
    </div>
  );
}
