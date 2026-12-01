import { createSeededRandom } from "@/modules/core";
import { createRoundRobin } from "@/modules/competitions";
import type { Player, PlayerPosition } from "@/modules/players";
import type { CareerInput } from "@/modules/career";
import type { WorldState } from "@/modules/world";
import { LEAGUE_NAMES, SIMULATED_CLUBS, SIMULATED_COUNTRIES } from "./catalog";

const FIRST_NAMES = ["Caio", "Dante", "Enzo", "Felipe", "Gael", "Heitor", "Iago", "Kai", "Léo", "Nico", "Ravi", "Teo"];
const LAST_NAMES = ["Alves", "Costa", "Duarte", "Ferraz", "Lima", "Moraes", "Nunes", "Prado", "Reis", "Vidal"];
const POSITIONS: PlayerPosition[] = ["GOL", "GOL", "DEF", "DEF", "DEF", "DEF", "DEF", "DEF", "MEI", "MEI", "MEI", "MEI", "MEI", "MEI", "ATA", "ATA", "ATA", "ATA"];

export function createSimulatedWorld(input: CareerInput): WorldState {
  const random = createSeededRandom(`${input.clubId}:${input.managerName}:world-2`);
  const leagueClubs = SIMULATED_CLUBS.filter((club) => club.countryId === input.countryId);
  const club = leagueClubs.find((item) => item.id === input.clubId);
  if (!club) throw new Error("Clube simulado não encontrado.");
  const leagueName = LEAGUE_NAMES[input.countryId] ?? "Liga Simulada";

  const fixtures = createRoundRobin(leagueClubs.map((item) => item.id), "2027-01-10", leagueName).map((fixture) => {
    if (fixture.round > 6) return fixture;
    return {
      ...fixture,
      status: "encerrado" as const,
      homeGoals: Math.floor(random() * 4),
      awayGoals: Math.floor(random() * 3),
    };
  });

  const players: Player[] = POSITIONS.map((position, index) => ({
    id: `${club.id}-player-${index + 1}`,
    clubId: club.id,
    name: `${FIRST_NAMES[Math.floor(random() * FIRST_NAMES.length)]} ${LAST_NAMES[Math.floor(random() * LAST_NAMES.length)]}`,
    shirtNumber: index + 1,
    position,
    age: 18 + Math.floor(random() * 16),
    rating: Math.max(58, Math.round(club.reputation - 7 + random() * 11 - (index > 10 ? 4 : 0))),
    form: Number((6.2 + random() * 2.1).toFixed(1)),
    status: index === 15 ? "lesionado" : "disponivel",
  }));

  const balance = 8_000_000 + club.reputation * 120_000;
  return {
    origin: "simulado",
    dataLabel: "SIMULAÇÃO",
    leagueName,
    countries: SIMULATED_COUNTRIES,
    clubs: SIMULATED_CLUBS,
    players,
    fixtures,
    tactics: {
      philosophy: input.philosophy,
      formation: input.philosophy === "ofensivo" ? "4-3-3" : input.philosophy === "defensivo" ? "5-3-2" : "4-2-3-1",
      pressing: input.philosophy === "ofensivo" ? "alto" : input.philosophy === "defensivo" ? "baixo" : "medio",
    },
    finance: {
      currency: "CC$",
      currencyLabel: "Moeda fictícia",
      balance,
      transferBudget: Math.round(balance * 0.42),
      wageBudget: 850_000 + club.reputation * 9_000,
      monthlyResult: 1_240_000,
      revenues: [
        { id: "bilheteria", label: "Bilheteria e sócios", amount: 2_180_000 },
        { id: "direitos", label: "Direitos de transmissão", amount: 3_450_000 },
        { id: "patrocinios", label: "Patrocínios simulados", amount: 1_760_000 },
      ],
      expenses: [
        { id: "salarios", label: "Salários do elenco", amount: -3_920_000 },
        { id: "operacao", label: "Operação e viagens", amount: -1_430_000 },
        { id: "base", label: "Categorias de base", amount: -800_000 },
      ],
      cashflow: [
        { month: "Set", result: -620_000 },
        { month: "Out", result: 840_000 },
        { month: "Nov", result: 310_000 },
        { month: "Dez", result: -280_000 },
        { month: "Jan", result: 1_020_000 },
        { month: "Fev", result: 1_240_000 },
      ],
    },
    news: [
      { id: "boas-vindas", date: "2027-02-15", category: "diretoria", title: `${input.managerName.trim()} inicia um novo ciclo`, summary: `A diretoria do ${club.name} definiu a classificação continental como objetivo desta temporada simulada.` },
      { id: "elenco", date: "2027-02-14", category: "elenco", title: "Elenco conclui a semana de preparação", summary: "O grupo treinou variações táticas e finalizações antes do próximo compromisso do calendário." },
      { id: "torcida", date: "2027-02-13", category: "torcida", title: "Torcida impulsiona campanha de sócios", summary: "A adesão ao plano de sócios fictício cresceu e a expectativa é de casa cheia na próxima partida em casa." },
      { id: "financas", date: "2027-02-12", category: "financeiro", title: "Caixa fecha o mês em terreno positivo", summary: "Receitas simuladas de transmissão e matchday superaram as despesas operacionais do período." },
    ],
    stadium: {
      name: club.stadiumName,
      capacity: 18_000 + club.reputation * 420,
      level: 3,
      averageAttendance: 15_000 + club.reputation * 310,
    },
    supporters: { satisfaction: 78, membership: 18_400 + club.reputation * 260, trend: "alta" },
  };
}
