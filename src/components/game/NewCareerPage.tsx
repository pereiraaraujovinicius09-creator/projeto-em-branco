import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, Globe2, HardDrive, Loader2, Shield, Sparkles, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Brand } from "./Brand";
import { ClubCrest } from "./ClubCrest";
import { SimulationBadge } from "./SimulationBadge";
import { SIMULATED_CLUBS, SIMULATED_COUNTRIES } from "@/demo/catalog";
import { validateCareerInput, type CareerErrors, type CareerInput } from "@/modules/career";
import { PHILOSOPHIES, type Philosophy } from "@/modules/tactics";
import { useCareer } from "@/state/use-career";
import { cn } from "@/lib/utils";

const philosophyContent: Record<Philosophy, { title: string; description: string; formation: string }> = {
  ofensivo: { title: "Ofensivo", description: "Pressão alta, amplitude e mais jogadores no ataque.", formation: "4-3-3" },
  equilibrado: { title: "Equilibrado", description: "Controle dos espaços e transições com segurança.", formation: "4-2-3-1" },
  defensivo: { title: "Defensivo", description: "Bloco compacto, proteção central e contra-ataques.", formation: "5-3-2" },
};

const steps = ["Treinador", "Filosofia", "Mundo", "Confirmação"];
const AVATARS = ["🧑‍💼", "👨‍💼", "👩‍💼", "🧔", "👩‍🦱", "🧑‍🏫"];
const EXPERIENCES = ["Ex-jogador", "Analista", "Professor", "Sem experiência"];
const QUALIFICATIONS = ["Licença nacional", "Licença continental", "Licença mundial"];
const MANAGEMENT_STYLES = ["Desenvolvedor", "Líder de vestiário", "Estrategista", "Gestor de recursos"];

export function NewCareerPage() {
  const navigate = useNavigate();
  const { startCareer, status, persistence } = useCareer();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<CareerErrors>({});
  const [form, setForm] = useState<CareerInput>({ managerName: "", nationality: "brasil", philosophy: "equilibrado", countryId: "brasil", clubId: "atletico-vale" });
  const [profile, setProfile] = useState({ age: "35", avatar: AVATARS[0], experience: EXPERIENCES[0], qualification: QUALIFICATIONS[0], style: MANAGEMENT_STYLES[0] });
  const availableClubs = useMemo(() => SIMULATED_CLUBS.filter((club) => club.countryId === form.countryId), [form.countryId]);
  const selectedClub = SIMULATED_CLUBS.find((club) => club.id === form.clubId);
  const selectedCountry = SIMULATED_COUNTRIES.find((country) => country.id === form.countryId);

  function update<K extends keyof CareerInput>(key: K, value: CareerInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validateCurrentStep(): boolean {
    const nextErrors = validateCareerInput(form, SIMULATED_COUNTRIES, SIMULATED_CLUBS);
    const fields = step === 1 ? ["managerName", "nationality"] : step === 2 ? ["philosophy"] : ["countryId", "clubId"];
    const visibleErrors = Object.fromEntries(Object.entries(nextErrors).filter(([key]) => fields.includes(key))) as CareerErrors;
    setErrors(visibleErrors);
    return Object.keys(visibleErrors).length === 0;
  }

  function nextStep() {
    if (validateCurrentStep()) setStep((current) => Math.min(4, current + 1));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (step < 4) { nextStep(); return; }
    const validation = validateCareerInput(form, SIMULATED_COUNTRIES, SIMULATED_CLUBS);
    if (Object.keys(validation).length > 0) { setErrors(validation); return; }
    try {
      await startCareer({
        ...form,
        age: Number(profile.age) || 35,
        avatar: profile.avatar,
        experience: profile.experience,
        qualification: profile.qualification,
        managementStyle: profile.style,
      });
      toast.success("Carreira criada e salva neste dispositivo.");
      await navigate({ to: "/" });
    } catch {
      toast.error("Não foi possível salvar a carreira. Verifique o armazenamento do navegador.");
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0 fine-grid opacity-40" />
      <div className="pointer-events-none fixed left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between"><Link to="/" aria-label="Voltar para a visão geral"><Brand /></Link><SimulationBadge /></header>
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center py-10">
          <div className="mb-8"><div className="flex items-center justify-between gap-2">{steps.map((label, index) => { const number = index + 1; return <div key={label} className="flex flex-1 items-center gap-2 last:flex-none"><div className="flex flex-col items-center gap-2"><span className={cn("flex size-8 items-center justify-center rounded-full border text-[11px] font-bold", number < step ? "border-primary bg-primary text-primary-foreground" : number === step ? "border-primary bg-primary/12 text-primary" : "border-border bg-card text-muted-foreground")}>{number < step ? <Check className="size-4" /> : number}</span><span className={cn("hidden text-[10px] font-semibold sm:block", number === step ? "text-primary" : "text-muted-foreground")}>{label}</span></div>{number < 4 && <span className={cn("mb-0 h-px flex-1 sm:mb-5", number < step ? "bg-primary" : "bg-border")} />}</div>; })}</div></div>

          <form onSubmit={submit} noValidate className="surface-panel overflow-hidden rounded-3xl">
            {step === 1 && <section className="p-6 sm:p-9"><div className="mb-7"><span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary"><UserRound className="size-5" /></span><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Passo 1 de 4</p><h1 className="mt-2 font-display text-2xl font-bold tracking-tight">Quem vai comandar o clube?</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">Crie o seu treinador para iniciar uma carreira no futebol mundial simulado.</p></div><div className="space-y-5"><div><span className="mb-2 block text-xs font-semibold">Avatar</span><div className="flex flex-wrap gap-2">{AVATARS.map((avatar) => <button key={avatar} type="button" aria-label={`Escolher avatar ${avatar}`} onClick={() => setProfile((current) => ({ ...current, avatar }))} className={cn("flex size-11 items-center justify-center rounded-xl border text-xl transition-colors", profile.avatar === avatar ? "border-primary bg-primary/15" : "border-border bg-background/40 hover:border-primary/40")}>{avatar}</button>)}</div></div><label className="block"><span className="mb-2 block text-xs font-semibold">Nome do treinador</span><input autoFocus value={form.managerName} onChange={(event) => update("managerName", event.target.value)} maxLength={40} placeholder="Ex.: Rafael Costa" aria-invalid={!!errors.managerName} aria-describedby={errors.managerName ? "manager-error" : undefined} className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30" />{errors.managerName && <span id="manager-error" role="alert" className="mt-2 block text-xs text-destructive">{errors.managerName}</span>}</label><label className="block"><span className="mb-2 block text-xs font-semibold">Nacionalidade</span><select value={form.nationality} onChange={(event) => update("nationality", event.target.value)} className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30">{SIMULATED_COUNTRIES.map((country) => <option key={country.id} value={country.id}>{country.demonym}</option>)}</select>{errors.nationality && <span role="alert" className="mt-2 block text-xs text-destructive">{errors.nationality}</span>}</label><div className="grid gap-3 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-xs font-semibold">Idade</span><input type="number" min="18" max="80" value={profile.age} onChange={(event) => setProfile((current) => ({ ...current, age: event.target.value }))} className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm outline-none focus:border-primary" /></label><label className="block"><span className="mb-2 block text-xs font-semibold">Experiência</span><select value={profile.experience} onChange={(event) => setProfile((current) => ({ ...current, experience: event.target.value }))} className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm outline-none focus:border-primary">{EXPERIENCES.map((item) => <option key={item}>{item}</option>)}</select></label><label className="block"><span className="mb-2 block text-xs font-semibold">Qualificação</span><select value={profile.qualification} onChange={(event) => setProfile((current) => ({ ...current, qualification: event.target.value }))} className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm outline-none focus:border-primary">{QUALIFICATIONS.map((item) => <option key={item}>{item}</option>)}</select></label><label className="block"><span className="mb-2 block text-xs font-semibold">Estilo de gestão</span><select value={profile.style} onChange={(event) => setProfile((current) => ({ ...current, style: event.target.value }))} className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm outline-none focus:border-primary">{MANAGEMENT_STYLES.map((item) => <option key={item}>{item}</option>)}</select></label></div></div></section>}

            {step === 2 && <section className="p-6 sm:p-9"><div className="mb-7"><span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary"><Sparkles className="size-5" /></span><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Passo 2 de 4</p><h1 className="mt-2 font-display text-2xl font-bold tracking-tight">Como seu time vai jogar?</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">A filosofia define a formação e a intensidade inicial. Você poderá evoluir as táticas nas próximas fases.</p></div><div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Filosofia de jogo">{PHILOSOPHIES.map((philosophy) => { const content = philosophyContent[philosophy]; const selected = form.philosophy === philosophy; return <button key={philosophy} type="button" role="radio" aria-checked={selected} onClick={() => update("philosophy", philosophy)} className={cn("relative rounded-2xl border p-4 text-left transition-colors", selected ? "border-primary bg-primary/10" : "border-border bg-background/40 hover:border-primary/40")}><span className={cn("mb-4 flex size-5 items-center justify-center rounded-full border", selected ? "border-primary bg-primary text-primary-foreground" : "border-input")}>{selected && <Check className="size-3" />}</span><span className="block text-sm font-bold">{content.title}</span><span className="mt-2 block text-[11px] leading-5 text-muted-foreground">{content.description}</span><span className="mt-4 inline-block rounded-md bg-secondary px-2 py-1 font-display text-[10px] font-semibold text-secondary-foreground">{content.formation}</span></button>; })}</div></section>}

            {step === 3 && <section className="p-6 sm:p-9"><div className="mb-7"><span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary"><Globe2 className="size-5" /></span><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Passo 3 de 4</p><h1 className="mt-2 font-display text-2xl font-bold tracking-tight">Escolha onde começar</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">Três países e dezoito clubes fictícios formam a primeira versão deste mundo.</p></div><label className="mb-5 block"><span className="mb-2 block text-xs font-semibold">País da liga</span><select value={form.countryId} onChange={(event) => { const countryId = event.target.value; const firstClub = SIMULATED_CLUBS.find((club) => club.countryId === countryId); setForm((current) => ({ ...current, countryId, clubId: firstClub?.id ?? "" })); setErrors({}); }} className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30">{SIMULATED_COUNTRIES.map((country) => <option key={country.id} value={country.id}>{country.name}</option>)}</select></label><div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Clube inicial">{availableClubs.map((club) => { const selected = form.clubId === club.id; return <button key={club.id} type="button" role="radio" aria-checked={selected} onClick={() => update("clubId", club.id)} className={cn("flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors", selected ? "border-primary bg-primary/10" : "border-border bg-background/40 hover:border-primary/40")}><ClubCrest club={club} /><span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold">{club.name}</span><span className="mt-1 block text-[10px] text-muted-foreground">{club.city} · Força {club.reputation}</span></span>{selected && <Check className="size-4 shrink-0 text-primary" />}</button>; })}</div>{errors.clubId && <p role="alert" className="mt-3 text-xs text-destructive">{errors.clubId}</p>}</section>}

            {step === 4 && selectedClub && <section className="p-6 sm:p-9"><div className="mb-7 text-center"><ClubCrest club={selectedClub} size="lg" className="mx-auto" /><p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Tudo pronto</p><h1 className="mt-2 font-display text-2xl font-bold tracking-tight">Comece sua história no {selectedClub.name}</h1><p className="mt-2 text-sm text-muted-foreground">Revise as escolhas antes de assinar com o clube fictício.</p></div><div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-background/40 p-4 text-xs sm:grid-cols-4"><div><p className="text-[10px] text-muted-foreground">Treinador</p><p className="mt-1.5 truncate font-semibold">{form.managerName.trim()}</p></div><div><p className="text-[10px] text-muted-foreground">País</p><p className="mt-1.5 font-semibold">{selectedCountry?.name}</p></div><div><p className="text-[10px] text-muted-foreground">Filosofia</p><p className="mt-1.5 font-semibold capitalize">{form.philosophy}</p></div><div><p className="text-[10px] text-muted-foreground">Formação</p><p className="mt-1.5 font-semibold">{philosophyContent[form.philosophy].formation}</p></div></div>{persistence === "local" && <div className="mt-4 rounded-xl border border-warning/25 bg-warning/10 p-3 text-[11px] leading-5 text-warning">Ao confirmar, a carreira salva anteriormente neste dispositivo será substituída.</div>}<div className="mt-4 flex items-start gap-3 rounded-xl bg-secondary/55 p-4 text-[11px] leading-5 text-muted-foreground"><HardDrive className="mt-0.5 size-4 shrink-0 text-primary" /><span>A carreira será salva somente neste navegador. Não há login nem sincronização em nuvem nesta versão.</span></div></section>}

            <footer className="flex items-center justify-between gap-3 border-t border-border bg-secondary/25 px-5 py-4 sm:px-8"><button type="button" onClick={() => step === 1 ? void navigate({ to: "/" }) : setStep((current) => current - 1)} className="inline-flex h-11 items-center gap-2 rounded-xl px-3 text-xs font-semibold text-muted-foreground hover:text-foreground"><ChevronLeft className="size-4" />{step === 1 ? "Cancelar" : "Voltar"}</button><button type="submit" disabled={status === "saving"} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60">{status === "saving" ? <Loader2 className="size-4 animate-spin" /> : step === 4 ? <Shield className="size-4" /> : <ArrowRight className="size-4" />}{status === "saving" ? "Salvando..." : step === 4 ? "Assinar e começar" : "Continuar"}</button></footer>
          </form>
          <p className="mt-5 text-center text-[10px] leading-5 text-muted-foreground">Clubes, atletas, competições e valores são simulados. CC$ é moeda fictícia.</p>
        </div>
      </div>
    </main>
  );
}
