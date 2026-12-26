export type CalculatorMeta = {
  slug: string;
  title: string;
  short: string;
  description: string;
  emoji: string;
  live: boolean;
};

/**
 * Central registry of every calculator on the site.
 * Flip `live` to true as you build each tool — the homepage grid, related-tool
 * links and sitemap all read from this one list, so links never go stale.
 */
export const calculators: CalculatorMeta[] = [
  {
    slug: "mortgage-calculator",
    title: "Mortgage Repayment Calculator",
    short: "Mortgage Repayment",
    description:
      "Monthly payment, total interest and a full amortization schedule, with extra-payment what-ifs.",
    emoji: "\u{1F3E0}",
    live: true,
  },
  {
    slug: "mortgage-affordability-calculator",
    title: "Mortgage Affordability Calculator",
    short: "Affordability",
    description:
      "See how much home you can afford based on income, debts, deposit and rate.",
    emoji: "\u{1F4CA}",
    live: false,
  },
  {
    slug: "loan-calculator",
    title: "Personal Loan Calculator",
    short: "Personal Loan",
    description:
      "Repayments and total cost for any personal or installment loan by APR and term.",
    emoji: "\u{1F4B7}",
    live: false,
  },
  {
    slug: "refinance-calculator",
    title: "Refinance / Remortgage Calculator",
    short: "Refinance",
    description:
      "Compare your current loan to a new rate and find your break-even point.",
    emoji: "\u{1F501}",
    live: false,
  },
  {
    slug: "salary-calculator",
    title: "Take-Home Pay Calculator",
    short: "Take-Home Pay",
    description:
      "Estimate net pay after tax and deductions for the US and UK.",
    emoji: "\u{1F9FE}",
    live: false,
  },
  {
    slug: "compound-interest-calculator",
    title: "Compound Interest Calculator",
    short: "Compound Interest",
    description:
      "Project savings and investment growth with regular contributions.",
    emoji: "\u{1F4C8}",
    live: false,
  },
  {
    slug: "debt-payoff-calculator",
    title: "Debt Payoff Calculator",
    short: "Debt Payoff",
    description:
      "Snowball vs avalanche: see how fast you can be debt-free.",
    emoji: "\u2744\uFE0F",
    live: false,
  },
  {
    slug: "car-loan-calculator",
    title: "Car Loan Calculator",
    short: "Car Loan",
    description:
      "Work out monthly auto finance payments and total interest.",
    emoji: "\u{1F697}",
    live: false,
  },
  {
    slug: "retirement-calculator",
    title: "Retirement Savings Calculator",
    short: "Retirement",
    description:
      "Project your 401(k), ISA or pension pot at retirement.",
    emoji: "\u{1F334}",
    live: false,
  },
  {
    slug: "credit-card-payoff-calculator",
    title: "Credit Card Payoff Calculator",
    short: "Credit Card Payoff",
    description:
      "See how long it takes to clear a balance and the interest you'll pay.",
    emoji: "\u{1F4B3}",
    live: false,
  },
];
