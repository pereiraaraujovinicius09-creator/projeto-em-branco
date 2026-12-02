import type { Player } from "@/modules/players";
import { FORMATION_POSITIONS, FORMATIONS, PHILOSOPHIES, PRESSING_LEVELS, type TacticalSetup } from "@/modules/tactics";

export function selectLineup(players: Player[], clubId: string, tactics: TacticalSetup): Player[] {
  if (!FORMATIONS.includes(tactics.formation) || !PHILOSOPHIES.includes(tactics.philosophy) || !PRESSING_LEVELS.includes(tactics.pressing)) {
    throw new Error("Táticas inválidas.");
  }
  const available = players.filter((player) => player.clubId === clubId && player.status === "disponivel");
  const positions = FORMATION_POSITIONS[tactics.formation];
  if (tactics.lineup) {
    if (tactics.lineup.length !== 11 || new Set(tactics.lineup).size !== 11) throw new Error("Escale onze atletas diferentes.");
    return tactics.lineup.map((id, index) => {
      const player = available.find((item) => item.id === id);
      if (!player || player.position !== positions[index]) throw new Error("A escalação contém atleta indisponível ou fora de posição.");
      return player;
    });
  }
  const chosen: Player[] = [];
  for (const position of positions) {
    const player = available.filter((item) => item.position === position && !chosen.some((selected) => selected.id === item.id))
      .sort((a, b) => b.rating - a.rating || a.id.localeCompare(b.id))[0];
    if (!player) throw new Error(`Não há atletas disponíveis suficientes na posição ${position}.`);
    chosen.push(player);
  }
  return chosen;
}