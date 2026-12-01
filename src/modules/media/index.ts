import type { ISODate } from "@/modules/core";

export interface NewsItem {
  id: string;
  date: ISODate;
  category: "diretoria" | "elenco" | "torcida" | "financeiro";
  title: string;
  summary: string;
}
