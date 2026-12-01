import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { CalendarDays, ChevronRight, HardDrive, LayoutDashboard, Plus, Users, WalletCards, X } from "lucide-react";
import type { ReactNode } from "react";
import { Brand } from "./Brand";
import { ClubCrest } from "./ClubCrest";
import { SimulationBadge } from "./SimulationBadge";
import { useCareer } from "@/state/use-career";
import { currentClub } from "@/modules/career/selectors";
import { cn } from "@/lib/utils";

const navigation = [
  { to: "/", label: "Visão geral", shortLabel: "Início", icon: LayoutDashboard },
  { to: "/calendario", label: "Calendário", shortLabel: "Jogos", icon: CalendarDays },
  { to: "/elenco", label: "Elenco", shortLabel: "Elenco", icon: Users },
  { to: "/financas", label: "Finanças", shortLabel: "Finanças", icon: WalletCards },
] as const;

function Navigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = useLocation({ select: (location) => location.pathname });
  return (
    <nav aria-label={mobile ? "Navegação principal móvel" : "Navegação principal"} className={mobile ? "grid grid-cols-4" : "space-y-1.5"}>
      {navigation.map((item) => {
        const active = pathname === item.to;
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={active ? "page" : undefined}
            className={cn(
              mobile ? "flex min-h-16 flex-col items-center justify-center gap-1.5 text-[10px] font-semibold" : "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
              active ? "text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground",
              !mobile && active && "bg-primary/12 text-primary",
            )}
          >
            <span className={cn("relative flex items-center justify-center", mobile && active && "text-primary")}>
              {mobile && active && <span className="absolute -top-3 h-0.5 w-7 rounded-full bg-primary" />}
              <Icon className={mobile ? "size-5" : "size-[18px]"} strokeWidth={active ? 2.3 : 1.8} />
            </span>
            <span>{mobile ? item.shortLabel : item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function LoadingScreen() {
  return (
    <div className="space-y-5" aria-label="Carregando carreira" aria-busy="true">
      <div className="h-20 animate-pulse rounded-2xl bg-card" />
      <div className="h-64 animate-pulse rounded-2xl bg-card" />
      <div className="grid gap-5 md:grid-cols-2"><div className="h-72 animate-pulse rounded-2xl bg-card" /><div className="h-72 animate-pulse rounded-2xl bg-card" /></div>
    </div>
  );
}

export function GameLayout() {
  const { career, status, persistence, error, dismissError } = useCareer();
  const club = career ? currentClub(career) : null;

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar px-5 py-6 lg:flex">
        <Link to="/" aria-label="Clube Campeão WORLD 2.0 — início"><Brand /></Link>
        <div className="my-7 h-px bg-sidebar-border" />
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Minha carreira</p>
        <Navigation />
        <div className="mt-auto space-y-4">
          {club && career && (
            <div className="rounded-2xl border border-sidebar-border bg-secondary/50 p-4">
              <div className="flex items-center gap-3"><ClubCrest club={club} size="sm" /><div className="min-w-0"><p className="truncate text-xs font-semibold text-foreground">{club.name}</p><p className="mt-0.5 text-[10px] text-muted-foreground">Temporada {career.season}</p></div></div>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground"><HardDrive className="size-3.5" />{persistence === "local" ? "Salvo neste dispositivo" : "Carreira de demonstração"}</div>
            </div>
          )}
          <Link to="/nova-carreira" className="flex h-11 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/10 text-xs font-bold text-primary transition-colors hover:bg-primary/18"><Plus className="size-4" /> Nova carreira</Link>
          <p className="px-2 text-[9px] leading-4 text-muted-foreground">Universo e dados inteiramente simulados. CC$ é moeda fictícia.</p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-8">
            <div className="flex items-center gap-3 lg:hidden"><Brand compact /><div><p className="font-display text-xs font-bold">CLUBE CAMPEÃO</p><p className="text-[9px] tracking-[0.2em] text-primary">WORLD 2.0</p></div></div>
            <div className="hidden items-center gap-2 text-xs text-muted-foreground lg:flex"><span className="size-1.5 rounded-full bg-success" /> Mundo simulado ativo <span className="text-border">/</span> Temporada {career?.season ?? "2027"}</div>
            <div className="flex items-center gap-2"><SimulationBadge /><Link to="/nova-carreira" className="hidden size-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground sm:flex lg:hidden" aria-label="Criar nova carreira"><Plus className="size-4" /></Link></div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
          {error && <div role="alert" className="mb-5 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4 text-xs leading-5 text-warning"><div className="flex-1">{error}</div><button type="button" onClick={dismissError} aria-label="Fechar aviso" className="rounded-md p-0.5 hover:bg-warning/10"><X className="size-4" /></button></div>}
          {status === "loading" || !career ? <LoadingScreen /> : <Outlet />}
          <footer className="mt-8 flex flex-col gap-2 border-t border-border/60 pt-5 text-[10px] leading-4 text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><span>Clube Campeão WORLD 2.0 · Primeira entrega</span><span>Todos os clubes, atletas, resultados e valores são simulados.</span></footer>
        </main>
      </div>

      <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-2 backdrop-blur-xl lg:hidden"><Navigation mobile /></div>
    </div>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link to={to} className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline">{children}<ChevronRight className="size-3.5" /></Link>;
}
