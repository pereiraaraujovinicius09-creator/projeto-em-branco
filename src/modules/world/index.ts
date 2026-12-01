import type { SimulatedDataset } from "@/modules/core";
import type { Country } from "@/modules/countries";
import type { Club } from "@/modules/clubs";
import type { Player } from "@/modules/players";
import type { Fixture } from "@/modules/competitions";
import type { FinanceState } from "@/modules/finance";
import type { NewsItem } from "@/modules/media";
import type { TacticalSetup } from "@/modules/tactics";
import type { Stadium } from "@/modules/stadium";
import type { SupporterMetrics } from "@/modules/supporters";

export interface WorldState extends SimulatedDataset {
  leagueName: string;
  countries: Country[];
  clubs: Club[];
  players: Player[];
  fixtures: Fixture[];
  finance: FinanceState;
  news: NewsItem[];
  tactics: TacticalSetup;
  stadium: Stadium;
  supporters: SupporterMetrics;
}
