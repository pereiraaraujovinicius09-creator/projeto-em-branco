import type { Country } from "@/modules/countries";
import type { Club } from "@/modules/clubs";

export const SIMULATED_COUNTRIES: Country[] = [
  { id: "brasil", name: "Brasil", code: "BR", demonym: "Brasileiro(a)" },
  { id: "argentina", name: "Argentina", code: "AR", demonym: "Argentino(a)" },
  { id: "inglaterra", name: "Inglaterra", code: "EN", demonym: "Inglês(a)" },
  { id: "espanha", name: "Espanha", code: "ES", demonym: "Espanhol(a)" },
  { id: "alemanha", name: "Alemanha", code: "DE", demonym: "Alemão(ã)" },
  { id: "italia", name: "Itália", code: "IT", demonym: "Italiano(a)" },
  { id: "franca", name: "França", code: "FR", demonym: "Francês(a)" },
  { id: "portugal", name: "Portugal", code: "PT", demonym: "Português(a)" },
];

export const SIMULATED_CLUBS: Club[] = [
  { id: "atletico-vale", countryId: "brasil", name: "Atlético Vale", shortName: "Atlético Vale", initials: "AVA", city: "Belo Horizonte", stadiumName: "Arena Vale", reputation: 82 },
  { id: "estrela-norte", countryId: "brasil", name: "Estrela do Norte", shortName: "Estrela", initials: "EDN", city: "Belém", stadiumName: "Estádio do Norte", reputation: 78 },
  { id: "real-serrano", countryId: "brasil", name: "Real Serrano", shortName: "Real Serrano", initials: "RSE", city: "Porto Alegre", stadiumName: "Coliseu Serrano", reputation: 80 },
  { id: "uniao-central", countryId: "brasil", name: "União Central", shortName: "União Central", initials: "UCE", city: "Goiânia", stadiumName: "Arena Central", reputation: 74 },
  { id: "mare-azul", countryId: "brasil", name: "Maré Azul", shortName: "Maré Azul", initials: "MAZ", city: "Salvador", stadiumName: "Arena Maré", reputation: 76 },
  { id: "tricolor-serra", countryId: "brasil", name: "Tricolor Serra", shortName: "Tricolor", initials: "TCS", city: "Curitiba", stadiumName: "Parque Serra", reputation: 72 },
  { id: "royal-thames", countryId: "inglaterra", name: "Royal Thames", shortName: "Royal Thames", initials: "RTH", city: "Londres", stadiumName: "Thames Park", reputation: 84 },
  { id: "north-harbour", countryId: "inglaterra", name: "North Harbour", shortName: "North Harbour", initials: "NHA", city: "Liverpool", stadiumName: "Harbour Ground", reputation: 81 },
  { id: "kingsbridge", countryId: "inglaterra", name: "Kingsbridge", shortName: "Kingsbridge", initials: "KGB", city: "Manchester", stadiumName: "Kings Field", reputation: 79 },
  { id: "albion-cliffs", countryId: "inglaterra", name: "Albion Cliffs", shortName: "Albion", initials: "ALC", city: "Brighton", stadiumName: "Cliffside Stadium", reputation: 75 },
  { id: "ironworks", countryId: "inglaterra", name: "Ironworks FC", shortName: "Ironworks", initials: "IRW", city: "Sheffield", stadiumName: "Forge Stadium", reputation: 73 },
  { id: "westminster-athletic", countryId: "inglaterra", name: "Westminster Athletic", shortName: "Westminster", initials: "WAT", city: "Londres", stadiumName: "Capital Arena", reputation: 77 },
  { id: "deportivo-azahar", countryId: "espanha", name: "Deportivo Azahar", shortName: "Deportivo", initials: "DAZ", city: "Valência", stadiumName: "Campo Azahar", reputation: 83 },
  { id: "real-del-mar", countryId: "espanha", name: "Real del Mar", shortName: "Real del Mar", initials: "RDM", city: "Santander", stadiumName: "Estadio del Mar", reputation: 80 },
  { id: "atletico-verde", countryId: "espanha", name: "Atlético Verde", shortName: "Atlético Verde", initials: "ATV", city: "Sevilha", stadiumName: "Verde Arena", reputation: 78 },
  { id: "union-castella", countryId: "espanha", name: "Unión Castella", shortName: "Unión Castella", initials: "UCA", city: "Valladolid", stadiumName: "Campo Castella", reputation: 76 },
  { id: "costa-brava", countryId: "espanha", name: "Costa Brava CF", shortName: "Costa Brava", initials: "CBR", city: "Girona", stadiumName: "Marina Stadium", reputation: 74 },
  { id: "monte-real", countryId: "espanha", name: "Monte Real", shortName: "Monte Real", initials: "MTR", city: "Madri", stadiumName: "Alto Monte", reputation: 82 },
];

export const LEAGUE_NAMES: Record<string, string> = {
  brasil: "Liga Nacional do Brasil",
  argentina: "Liga Argentina Simulada",
  inglaterra: "Liga Inglesa de Clubes",
  espanha: "Liga Espanhola de Clubes",
  alemanha: "Bundesliga Simulada",
  italia: "Liga Italiana Simulada",
  franca: "Ligue 1 Simulada",
  portugal: "Liga Portuguesa Simulada",
};
