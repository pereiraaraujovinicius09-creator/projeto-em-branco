import { createFileRoute } from "@tanstack/react-router";
import { NewCareerPage } from "@/components/game/NewCareerPage";

export const Route = createFileRoute("/nova-carreira")({
  head: () => ({
    meta: [
      { title: "Nova carreira | Clube Campeão WORLD 2.0" },
      { name: "description", content: "Crie seu treinador, escolha uma filosofia e assuma um clube fictício no mundo simulado." },
      { property: "og:title", content: "Nova carreira | Clube Campeão WORLD 2.0" },
      { property: "og:description", content: "Comece uma carreira de treinador em um universo de futebol inteiramente simulado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewCareerPage,
});
