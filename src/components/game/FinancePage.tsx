import { ArrowDownLeft, ArrowUpRight, CircleDollarSign, Landmark, WalletCards } from "lucide-react";
import { useCareer } from "@/state/use-career";
import { currentClub } from "@/modules/career/selectors";
import { formatGameMoney } from "@/modules/finance";
import { PageHeader } from "./PageHeader";
import { MetricCard } from "./MetricCard";
import { SectionCard } from "./SectionCard";
import { EmptyState } from "./EmptyState";
import { cn } from "@/lib/utils";

export function FinancePage() {
  const { career } = useCareer();
  if (!career) return null;
  const club = currentClub(career);
  const finance = career.world.finance;
  const maxCashflow = Math.max(...finance.cashflow.map((item) => Math.abs(item.result)), 1);

  return (
    <>
      <PageHeader eyebrow={`${club.name} · Temporada ${career.season}`} title="Finanças do clube" description="Valores exclusivamente simulados em CC$, moeda fictícia do jogo. Nenhuma transação representa dinheiro real." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5"><MetricCard icon={Landmark} label="Caixa" value={formatGameMoney(finance.balance)} detail="Saldo total simulado" /><MetricCard icon={WalletCards} label="Transferências" value={formatGameMoney(finance.transferBudget)} detail="Orçamento disponível" /><MetricCard icon={CircleDollarSign} label="Salários" value={formatGameMoney(finance.wageBudget)} detail="Limite mensal fictício" /><MetricCard icon={ArrowUpRight} label="Resultado" value={formatGameMoney(finance.monthlyResult)} detail="Balanço do mês atual" /></div>
      <div className="mt-5 grid items-start gap-5 xl:grid-cols-5">
        <SectionCard title="Receitas e despesas" eyebrow="Demonstrativo mensal" className="xl:col-span-3">
          <div className="grid sm:grid-cols-2"><div className="border-b border-border/60 p-5 sm:border-b-0 sm:border-r"><h3 className="flex items-center gap-2 text-xs font-semibold text-success"><ArrowUpRight className="size-4" /> Receitas</h3><div className="mt-4 space-y-4">{finance.revenues.map((entry) => <div key={entry.id} className="flex items-center justify-between gap-4 text-xs"><span className="text-muted-foreground">{entry.label}</span><span className="shrink-0 font-semibold">{formatGameMoney(entry.amount)}</span></div>)}</div></div><div className="p-5"><h3 className="flex items-center gap-2 text-xs font-semibold text-destructive"><ArrowDownLeft className="size-4" /> Despesas</h3><div className="mt-4 space-y-4">{finance.expenses.map((entry) => <div key={entry.id} className="flex items-center justify-between gap-4 text-xs"><span className="text-muted-foreground">{entry.label}</span><span className="shrink-0 font-semibold">{formatGameMoney(entry.amount)}</span></div>)}</div></div></div>
          <div className="flex items-center justify-between border-t border-border bg-secondary/30 px-5 py-4 text-xs"><span className="font-semibold">Resultado do período</span><span className="font-display text-base font-bold text-success">{formatGameMoney(finance.monthlyResult)}</span></div>
        </SectionCard>
        <SectionCard title="Fluxo de caixa" eyebrow="Últimos 6 meses" className="xl:col-span-2">
          {finance.cashflow.length === 0 ? <EmptyState icon={CircleDollarSign} title="Sem movimentações" description="Nenhum resultado financeiro simulado foi registrado." /> : <div className="space-y-4 p-5">{finance.cashflow.map((item) => <div key={item.month} className="grid grid-cols-[32px_1fr_auto] items-center gap-3"><span className="text-[10px] font-semibold text-muted-foreground">{item.month}</span><div className="h-2 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", item.result >= 0 ? "bg-primary" : "bg-destructive")} style={{ width: `${Math.max(8, Math.abs(item.result) / maxCashflow * 100)}%` }} /></div><span className={cn("w-24 text-right text-[10px] font-semibold", item.result >= 0 ? "text-success" : "text-destructive")}>{formatGameMoney(item.result)}</span></div>)}</div>}
        </SectionCard>
      </div>
      <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/8 p-4 text-[11px] leading-5 text-muted-foreground"><strong className="font-semibold text-primary">Sobre CC$:</strong> moeda fictícia usada apenas na simulação. Orçamentos, salários, receitas e despesas não correspondem a dados financeiros oficiais de clubes reais.</div>
    </>
  );
}
