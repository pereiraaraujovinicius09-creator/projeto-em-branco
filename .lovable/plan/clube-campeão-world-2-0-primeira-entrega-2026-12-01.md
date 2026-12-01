# Clube Campeão WORLD 2.0 — primeira entrega

## Escopo

1. Registrar a auditoria real do repositório antigo e o diagnóstico do projeto atual, separando regras reaproveitáveis de integrações que não serão copiadas.
2. Criar a arquitetura modular e a documentação: Core, Career, World, Countries, Clubs, Players, Competitions, Transfers, Contracts, Match Engine, Tactics, Finance, Academy, Staff, Stadium, Supporters, Media, Persistence e Integrations.
3. Construir o design system escuro e premium, com azul predominante, navegação inferior no mobile e barra lateral no desktop.
4. Entregar dashboard responsivo com carreira, clube, próximos jogos, classificação, elenco, notícias e finanças; todos os dados marcados como SIMULAÇÃO e valores em moeda fictícia.
5. Criar o fluxo validado de nova carreira: técnico, nacionalidade, filosofia, país e clube, com confirmação e navegação ao dashboard.
6. Centralizar o estado da carreira e implementar repositório versionado em armazenamento local, com carregamento, erro e estado vazio; sem autenticação ou nuvem simuladas.
7. Adicionar páginas funcionais de calendário, elenco e finanças para que toda navegação e todo botão tenham destino real.
8. Testar regras de criação, classificação e persistência; executar testes, lint, typecheck e build, corrigir falhas e verificar o fluxo no navegador.

## Limites desta rodada

- Somente dados simulados e clubes fictícios; nenhuma informação será apresentada como oficial.
- Sem motor de partidas jogável, transferências, contratos ou sistemas econômicos ativos: esta entrega define suas fronteiras de domínio, sem fingir funcionalidade.
- Sem Supabase, API-Football, autenticação, PWA offline ou escrita no repositório antigo.

## Organização técnica

- `src/modules/`: tipos e regras por domínio; UI não calcula simulação.
- `src/demo/`: dados e geração determinística exclusivamente simulados.
- `src/components/game/`: apresentação e interações.
- `src/state/`: fonte única do estado da carreira.
- Rotas TanStack para dashboard, nova carreira, calendário, elenco e finanças.
- Testes Vitest próximos às regras centrais e documentação em README, AGENTS, auditoria e roadmap.
