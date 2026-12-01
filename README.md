# Clube Campeão WORLD 2.0

Jogo mobile-first de gestão de futebol que combina realismo administrativo, profundidade e diversão. Esta é a primeira fatia funcional: dashboard da carreira, calendário, elenco, finanças e criação de uma nova carreira.

> **SIMULAÇÃO:** nesta fase, todos os países, clubes, atletas, competições, notícias, resultados e valores exibidos são fictícios/simulados. Não são dados oficiais. **CC$ é moeda fictícia e nunca representa dinheiro real.**

## O que funciona

- Dashboard responsivo com próxima partida, panorama da carreira, classificação, agenda, elenco, finanças e notícias.
- Navegação inferior em telas pequenas e barra lateral no desktop.
- Calendário com filtros de próximos jogos e resultados.
- Elenco com busca e filtro por posição.
- Finanças com receitas, despesas e fluxo de caixa simulados.
- Nova carreira em quatro passos: treinador, nacionalidade, filosofia, país e clube, com validação e confirmação.
- Persistência versionada no `localStorage`, atrás da interface `CareerRepository`; sem login ou nuvem.
- Carreira de demonstração em memória quando não existe save local.

## Stack

TanStack Start, React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/Radix, Lucide e Vitest. Não há novas dependências nesta entrega.

## Executar e validar

```sh
bun install
bun run dev
bun run test
bun run lint
bun run build
```

## Estrutura

```text
src/
  modules/          # contratos e regras puras por domínio
  demo/             # catálogo e geração determinística exclusivamente simulada
  state/            # fonte única da carreira e ciclo de persistência
  components/game/  # apresentação e interações, sem regras de simulação
  routes/           # rotas TanStack Start
docs/
  arquitetura.md
  auditoria-repositorio-antigo.md
roadmap.md
```

Os módulos incluem Core, Career, World, Countries, Clubs, Players, Competitions, Transfers, Contracts, Match Engine, Tactics, Finance, Academy, Staff, Stadium, Supporters, Media, Persistence e Integrations. Sistemas ainda não jogáveis possuem apenas contratos de fronteira, claramente documentados.

## Persistência

A chave local é `clube-campeao:career:v1`. O envelope contém `version`, `savedAt` e `career`. O repositório valida o formato ao ler e grava um clone do snapshot. Falhas de leitura abrem a demonstração sem apagar o save; falhas de escrita são informadas ao usuário.

Supabase/Lovable Cloud, autenticação e API-Football são integrações **planejadas**, não configuradas. Nenhuma credencial é necessária ou exposta no cliente.

## Auditoria do legado

O repositório público `futeboloculto5-hash/project-integration-flow` foi lido sem operações de escrita. O detalhamento do que foi reaproveitado, do que ficou de fora e das limitações está em [`docs/auditoria-repositorio-antigo.md`](docs/auditoria-repositorio-antigo.md).

## Documentação

- [Arquitetura e limites](docs/arquitetura.md)
- [Auditoria do repositório antigo](docs/auditoria-repositorio-antigo.md)
- [Roadmap por fases](roadmap.md)
- Regras de contribuição e arquitetura em `AGENTS.md`.

Construído com [Lovable](https://lovable.dev).
