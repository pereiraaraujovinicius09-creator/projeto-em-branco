export interface FinanceEntry {
  id: string;
  label: string;
  amount: number;
}

export interface FinanceState {
  currency: "CC$";
  currencyLabel: "Moeda fictícia";
  balance: number;
  transferBudget: number;
  wageBudget: number;
  monthlyResult: number;
  revenues: FinanceEntry[];
  expenses: FinanceEntry[];
  cashflow: Array<{ month: string; result: number }>;
}

export function formatGameMoney(value: number): string {
  const absolute = Math.abs(value);
  const formatted = absolute >= 1_000_000
    ? `${(absolute / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`
    : `${Math.round(absolute / 1_000).toLocaleString("pt-BR")} mil`;
  return `${value < 0 ? "-" : ""}CC$ ${formatted}`;
}
