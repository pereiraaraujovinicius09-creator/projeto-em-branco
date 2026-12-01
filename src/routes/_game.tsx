import { createFileRoute } from "@tanstack/react-router";
import { GameLayout } from "@/components/game/GameLayout";

export const Route = createFileRoute("/_game")({
  component: GameLayout,
});
