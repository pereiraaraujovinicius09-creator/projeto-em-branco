# Arquitetura — primeira entrega

## Princípios

1. **Domínio fora da UI.** Componentes renderizam estado e capturam intenção; geração, validação, calendário e classificação ficam em módulos.
2. **Uma carreira, uma fonte de verdade.** `CareerProvider` mantém o snapshot consumido por todas as páginas.
3. **Simulação determinística.** `createSeededRandom` permite reproduzir o mundo a partir das escolhas iniciais.
4. **Persistência substituível.** A UI depende de `CareerRepository`, não de detalhes do armazenamento.
5. **Sem capacidade fingida.** Sistemas futuros têm tipos de fronteira, mas nenhuma ação ou integração ativa.
6. **Procedência explícita.** `DataOrigin` distingue oficial, pesquisado, estimado e simulado; os snapshots desta fase carregam `origin: "simulado"` e `dataLabel: "SIMULAÇÃO"`.

## Mapa de módulos

| Módulo | Responsabilidade nesta fase |
| --- | --- |
| `core` | IDs, datas, procedência e aleatoriedade determinística |
| `career` | Snapshot, entrada, validação, criação e seletores da carreira |
| `world` | Composição do mundo consumido pela carreira |
| `countries` | Contrato de países e nacionalidades |
| `clubs` | Contrato e consulta de clubes |
| `players` | Atletas, posições e condição |
| `competitions` | Calendário turno/returno, jogos e classificação |
| `transfers` | Contrato futuro de propostas; sem mercado ativo |
| `contracts` | Contrato futuro de vínculos; sem negociação ativa |
| `match-engine` | Interface futura do motor; sem simulação de partida ao vivo |
| `tactics` | Filosofia, formação e pressão iniciais |
| `finance` | Modelo financeiro e formatação de CC$ fictício |
| `academy` | Contrato futuro de categorias de base |
| `staff` | Contrato futuro de comissão técnica |
| `stadium` | Capacidade, nível e público do estádio |
| `supporters` | Satisfação, sócios e tendência da torcida |
| `media` | Notícias do mundo simulado |
| `persistence` | Interface de repositório e implementação local versionada |
| `integrations` | Estado declarativo de integrações planejadas |

## Fluxo de criação

```text
Formulário
  -> validateCareerInput
  -> createSimulatedCareer (camada demo)
       -> createSimulatedWorld
       -> createCareer (domínio)
  -> CareerRepository.save
  -> CareerProvider atualiza o snapshot único
  -> navegação para /
```

## Limites de dados

- `src/demo/` é a única camada que fornece o catálogo fictício e gera o mundo desta fase.
- Regras de domínio não importam componentes React.
- Uma futura fonte oficial deve entrar por adaptador próprio e preservar a procedência por entidade; não basta trocar os arrays da demonstração.
- O save local não é autenticação, backup ou sincronização. Limpar os dados do navegador pode remover a carreira.

## Próxima evolução recomendada

Antes do motor de partidas, expandir os testes de calendário/classificação e configurar a persistência real da fase 3. A migração para nuvem deve manter o repositório local como recuperação, versionar o envelope e nunca substituir silenciosamente um save mais recente.
