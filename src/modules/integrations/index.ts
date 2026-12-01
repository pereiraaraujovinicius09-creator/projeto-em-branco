export interface IntegrationStatus {
  id: "lovable-cloud" | "api-football";
  status: "planejada" | "configurada";
  description: string;
}

export const PLANNED_INTEGRATIONS: IntegrationStatus[] = [
  { id: "lovable-cloud", status: "planejada", description: "Autenticação e sincronização de carreiras após configuração real." },
  { id: "api-football", status: "planejada", description: "Consulta de dados externos somente após credencial e implementação no servidor." },
];
