import { createFileRoute } from "@tanstack/react-router";
import { CalendarPage } from "@/components/game/CalendarPage";

export const Route = createFileRoute("/_game/calendario")({
  head: () => ({
    meta: [
      { title: "Calendário | Clube Campeão WORLD 2.0" },
      { name: "description", content: "Resultados e próximos jogos do clube na temporada simulada." },
      { property: "og:title", content: "Calendário | Clube Campeão WORLD 2.0" },
      { property: "og:description", content: "Explore a agenda completa da sua carreira simulada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CalendarPage,
});
