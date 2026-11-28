# Painel Comercial

Painel comercial interativo criado a partir da planilha **Gestão Comercial**, com 1.298 propostas registradas entre 2022 e 2026.

## Indicadores

- Total de propostas e propostas ganhas
- Taxa de conversão por ano, segmento, categoria, cliente e orçamentista
- Prazo médio de entrega das propostas
- Funil de propostas ganhas, perdidas e em aberto
- Distribuição por estado e tipo de proposta
- Volume das obras ganhas: área, concreto e aço
- Consulta detalhada das propostas de cada indicador, com busca e paginação

## Dados

Os arquivos `src/data/propostas.json` e `src/data/propostas-detalhes.json` contêm o retrato dos dados usados pelo painel, incluindo nomes de clientes, obras e municípios. **Este repositório é público e essas informações estão visíveis para qualquer pessoa.**

A taxa de conversão considera propostas ganhas (`Aceito` e `Concluído`) divididas pelas propostas com resultado final (`ganhas + Cancelado + Descartado`). Propostas em aberto não entram nesse cálculo.

## Executar localmente

Requer [Bun](https://bun.sh/).

```bash
bun install
bun run dev
```

## Testes

```bash
bunx vitest run
```

## Tecnologias

React 19, TanStack Start, Vite, Tailwind CSS e Recharts.
