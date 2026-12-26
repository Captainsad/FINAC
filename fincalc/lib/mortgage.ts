export type MortgageInput = {
  principal: number; // loan amount
  annualRate: number; // percent, e.g. 5.5
  years: number; // term in years
  extraMonthly?: number; // optional extra payment toward principal
};

export type AmortRow = {
  month: number;
  interest: number;
  principal: number;
  balance: number;
};

export type MortgageResult = {
  monthlyPayment: number; // scheduled payment (excludes any extra)
  totalInterest: number;
  totalPaid: number;
  payoffMonths: number;
  schedule: AmortRow[];
};

/**
 * Standard amortizing-loan math.
 *   M = P * r(1+r)^n / ((1+r)^n - 1)
 * where r = monthly rate and n = number of payments.
 * Pure function — no DOM, no React — so it's trivial to unit test.
 */
export function calculateMortgage({
  principal,
  annualRate,
  years,
  extraMonthly = 0,
}: MortgageInput): MortgageResult {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;

  const basePayment =
    r === 0
      ? principal / n
      : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  const payment = basePayment + Math.max(0, extraMonthly);
  let balance = principal;
  let totalInterest = 0;
  const schedule: AmortRow[] = [];
  let month = 0;

  // Hard cap guards against a payment too small to cover interest.
  while (balance > 0.005 && month < n + 1200) {
    month++;
    const interest = balance * r;
    let principalPaid = payment - interest;
    if (principalPaid <= 0) break; // payment can't reduce the balance
    if (principalPaid > balance) principalPaid = balance;
    balance -= principalPaid;
    totalInterest += interest;
    schedule.push({
      month,
      interest,
      principal: principalPaid,
      balance: Math.max(0, balance),
    });
  }

  return {
    monthlyPayment: basePayment,
    totalInterest,
    totalPaid: principal + totalInterest,
    payoffMonths: schedule.length,
    schedule,
  };
}

export type Currency = "USD" | "GBP";

export function formatCurrency(value: number, currency: Currency): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat(currency === "GBP" ? "en-GB" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(safe);
}
