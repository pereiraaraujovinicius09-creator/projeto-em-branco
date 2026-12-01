import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/game/Dashboard";

export const Route = createFileRoute("/_game/")({
  head: () => ({
    meta: [
      { title: "Visão geral | Clube Campeão WORLD 2.0" },
      { name: "description", content: "Central simulada da carreira com próxima partida, classificação, elenco, notícias e finanças." },
      { property: "og:title", content: "Visão geral | Clube Campeão WORLD 2.0" },
      { property: "og:description", content: "Acompanhe sua carreira em um universo de futebol inteiramente simulado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});
