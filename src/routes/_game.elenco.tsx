import { createFileRoute } from "@tanstack/react-router";
import { SquadPage } from "@/components/game/SquadPage";

export const Route = createFileRoute("/_game/elenco")({
  head: () => ({
    meta: [
      { title: "Elenco | Clube Campeão WORLD 2.0" },
      { name: "description", content: "Plantel fictício do clube com posições, idade, forma e avaliação simulada." },
      { property: "og:title", content: "Elenco | Clube Campeão WORLD 2.0" },
      { property: "og:description", content: "Conheça os atletas fictícios do seu clube na carreira simulada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SquadPage,
});
