# Auditoria do repositório antigo

Data da leitura: 2026-12-01.

Repositório: `https://github.com/futeboloculto5-hash/project-integration-flow`.

## Acesso e método

- A API pública do GitHub confirmou repositório público, branch padrão `main`, linguagem principal TypeScript e 169 arquivos na árvore lida, sem truncamento.
- Uma cópia temporária foi extraída em `/tmp` para inspeção; arquivos de ambiente não foram lidos.
- Nenhuma operação de escrita, push, merge ou alteração de branch foi executada.
- Os remotes Git do projeto atual apontam para o armazenamento privado do Lovable, não para o repositório antigo. Não foi afirmada nem presumida permissão de escrita no GitHub.

## O que existe no legado

A árvore e os arquivos lidos mostram:

- `src/lib/game/career.ts`: snapshot `CareerV2`, geração de elenco, calendário turno/returno, classificação, progressão diária, mercado, patrocínios, dívidas e estádio.
- `src/lib/match/engine.ts`: motor minuto a minuto com táticas, energia, eventos, substituições e estatísticas.
- `src/lib/game/seasons.ts`, `transfers.ts`, `finance.ts` e `academy.ts`: temporadas, negociações, finanças e categorias de base.
- `src/lib/game/storage.ts`: recuperação local e escrita em nuvem vinculada ao Supabase.
- `src/lib/career/simulation.ts`: funções puras de ranking de alvos, eventos de mercado, placar e classificação.
- `src/components/game/`: onboarding e telas de clube, temporada, mercado e base.
- Integrações Supabase, rotas de API-Football, migrations Drizzle e testes Vitest.
- `roadmap.md` legado registra funcionalidades já trabalhadas e também bloqueios de verificação em ambiente autenticado/hospedado.

Esses achados descrevem o código lido. Os testes e as integrações do repositório antigo **não foram executados nem validados** nesta auditoria.

## Reaproveitado nesta entrega

- A estratégia de aleatoriedade determinística por seed foi adaptada em `src/modules/core/index.ts`.
- A ideia do algoritmo de rotação para calendário turno/returno foi adaptada em `createRoundRobin`.
- A regra pura de pontos e desempates foi reconstruída com os novos tipos em `computeStandings`.
- A separação entre regras puras, telas e persistência orientou os limites modulares.
- A preocupação com versionamento e validação de saves foi mantida em uma implementação nova, exclusivamente local.

Nenhum arquivo foi copiado em massa. As adaptações usam os novos modelos, moeda fictícia CC$, clubes fictícios e marcação de simulação.

## Ausente no projeto atual antes desta rodada

O projeto atual continha o scaffold TanStack Start, componentes shadcn e uma rota inicial vazia. Não havia identidade do jogo, modelos de domínio, carreira, navegação, dados, persistência, regras de competição ou testes dessas regras.

## O que precisa ser reconstruído ou configurado depois

- Autenticação e banco: o código legado depende de arquivos gerados e infraestrutura inexistentes neste projeto; não foram importados.
- API-Football: rotas e credenciais não foram copiadas; nenhuma chamada está ativa.
- Migrações Drizzle/Supabase: não foram copiadas nem aplicadas.
- Motor de partidas, mercado, contratos, finanças ativas e base: são candidatos a reaproveitamento conceitual após revisão e testes, mas permanecem fora desta fatia.
- Interface antiga: não foi portada porque está acoplada ao estado `CareerV2` e ao CSS próprio do legado.

## Conclusão

O legado é uma referência útil principalmente para regras puras e requisitos de produto. A primeira entrega atual foi reconstruída sobre um snapshot menor e modular, sem herdar dependências de infraestrutura nem declarar funcionalidades que ainda não existem aqui.
