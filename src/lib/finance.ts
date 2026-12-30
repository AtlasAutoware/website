/*
 * The "Spent so far" figures on /donate. They are typed in here from the club's books, two Google
 * Sheets in Drive (Atlas Workspace > Databases): "Transactions (spending dashboard)" and
 * "Balances". README.md says how to bring them up to date. No row, vendor or donor goes here.
 */

export type FinanceCategory = { name: string; amount: number };
export type FinanceBalance = { account: string; balance: number; asOf: string };
export type FinanceSummary = {
  /** First and last transaction dates covered, ISO. */
  since: string;
  through: string;
  /** Money out by category, as positive numbers, largest first. */
  categories: FinanceCategory[];
  /** Cash on hand, from the Balances rows with "Show on website" set to Yes. */
  balances: FinanceBalance[];
};

export const FINANCE: FinanceSummary = {
  since: "2026-07-20",
  through: "2026-12-17",
  categories: [
    { name: "Parts for the training computer", amount: 4951.13 },
    { name: "Car parts and repairs", amount: 880.59 },
    { name: "Other", amount: 401.63 },
    { name: "Payment processing fees", amount: 88.68 },
    { name: "Software and services", amount: 67.06 },
    { name: "Program fee", amount: 50 },
  ],
  balances: [{ account: "Bank checking (U.S. Bank)", balance: 1863.41, asOf: "2026-11-09" }],
};

/** Everything spent, to the cent. */
export const totalSpent = (finance: FinanceSummary) =>
  Math.round(finance.categories.reduce((sum, c) => sum + c.amount, 0) * 100) / 100;

/* ---------- Formatting shared by the page ---------- */

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parts(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return { y, m, d };
}

/** "October 23, 2026" */
export function usDate(iso: string): string {
  const { y, m, d } = parts(iso);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export const usd2 = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
