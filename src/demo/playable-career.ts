import type { Career } from "@/modules/career";
import { createSeededRandom } from "@/modules/core";
import type { Player, PlayerPosition } from "@/modules/players";

const positions: PlayerPosition[] = ["GOL", "GOL", "DEF", "DEF", "DEF", "DEF", "DEF", "DEF", "MEI", "MEI", "MEI", "MEI", "MEI", "MEI", "ATA", "ATA", "ATA", "ATA"];
const names = ["Bruno", "Caio", "Diego", "Enzo", "Felipe", "Gabriel", "Hugo", "Iago", "João", "Lucas", "Mateus", "Nicolas"];
const surnames = ["Alves", "Bastos", "Costa", "Dias", "Freitas", "Lima", "Mendes", "Nunes", "Prado", "Reis"];

/** Add missing simulated squads without replacing any existing athlete or result. */
export function preparePlayableCareer(career: Career): Career {
  const players = [...career.world.players];
  for (const club of career.world.clubs) {
    const random = createSeededRandom(`squad-v1:${career.id}:${club.id}`);
    const existing = players.filter((p) => p.clubId === club.id);
    if (existing.length > 0) continue;
    for (const [index, position] of positions.entries()) {
      const rating = Math.max(50, Math.min(95, Math.round(club.reputation - 10 + random() * 14)));
      players.push({
        id: `${club.id}-player-${index + 1}`, clubId: club.id,
        name: `${names[Math.floor(random() * names.length)] ?? "Caio"} ${surnames[Math.floor(random() * surnames.length)] ?? "Costa"}`,
        shirtNumber: index + 1, position, age: 18 + Math.floor(random() * 16), rating,
        form: Number((6 + random() * 2).toFixed(1)), status: "disponivel", condition: 100, morale: 70,
        technical: { finishing: rating, passing: rating, defending: rating },
      });
    }
  }
  return { ...career, world: { ...career.world, players } };
}