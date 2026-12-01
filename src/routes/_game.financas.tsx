import { createFileRoute } from "@tanstack/react-router";
import { FinancePage } from "@/components/game/FinancePage";

export const Route = createFileRoute("/_game/financas")({
  head: () => ({
    meta: [
      { title: "Finanças | Clube Campeão WORLD 2.0" },
      { name: "description", content: "Resumo financeiro simulado do clube em CC$, a moeda fictícia do jogo." },
      { property: "og:title", content: "Finanças | Clube Campeão WORLD 2.0" },
      { property: "og:description", content: "Visualize caixa, orçamento e fluxo mensal em moeda inteiramente fictícia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FinancePage,
});
