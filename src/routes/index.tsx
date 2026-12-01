import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Projeto em Branco" },
      {
        name: "description",
        content: "Um ponto de partida vazio, pronto para receber a próxima ideia.",
      },
      { property: "og:title", content: "Projeto em Branco" },
      {
        property: "og:description",
        content: "Um ponto de partida vazio, pronto para receber a próxima ideia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <main className="min-h-screen bg-background" aria-label="Página em branco" />;
}
