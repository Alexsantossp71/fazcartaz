# Arquitetura — FazCartaz

Visão geral da arquitetura, fluxo de dados e decisões técnicas do projeto.

## Visão geral

FazCartaz é um gerador de cartazes (posters) interativo construído com **React 19**, **TypeScript** e **Vite**. O usuário escolhe um modelo, personaliza textos, cores e, opcionalmente, adiciona uma imagem. O cartaz final é exportado como PNG via Canvas 2D — sem dependências externas de renderização.

O app roda inteiramente no navegador (client-side rendering). Não há backend nem banco de dados; o estado do cartaz é persistido no `localStorage`.

## Stack

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| UI | React | 19.x |
| Linguagem | TypeScript (strict) | 5.x |
| Bundler | Vite | 8.x |
| Testes | Vitest + Testing Library | 4.x / 16.x |
| Ambiente de teste | jsdom | 29.x |
| Deploy | GitHub Pages (pasta `docs/`) | — |
| CI | GitHub Actions | — |

## Estrutura de diretórios

```
src/
├── components/           # Componentes React da interface
│   ├── EditorPanel.tsx   # Painel de edição (texts, cores, upload)
│   ├── PosterCanvas.tsx  # Prévia ao vivo do cartaz
│   └── TemplatePicker.tsx # Grade de seleção de modelos
├── data/
│   ├── templates.ts      # Modelos, formatos e exemplos rápidos
│   └── templates.test.ts # Testes unitários dos dados
├── hooks/
│   ├── usePosterState.ts # Hook principal de estado + localStorage
│   └── usePosterState.test.tsx
├── types/
│   └── poster.ts         # Tipos TypeScript (PosterState, PosterTemplate, etc.)
├── utils/
│   └── exportPoster.ts   # Lógica de renderização Canvas 2D e download PNG
├── test/
│   └── setup.ts          # Setup do Vitest (import de @testing-library/jest-dom)
├── App.tsx               # Componente raiz
├── App.test.tsx          # Testes de integração do fluxo principal
├── main.tsx               # Ponto de entrada React
└── styles.css             # Estilos globais (BEM, variáveis CSS)
```

## Fluxo de dados

```
App
 └── usePosterState() → PosterState (useState + localStorage)
      ├── selectedTemplate (useMemo)
      ├── updatePoster(key, value)
      ├── applyTemplate(templateId)
      ├── applyQuickExample(exampleId)
      └── resetPoster()
 ├── TemplatePicker → onSelect → applyTemplate()
 ├── EditorPanel    → onChange → updatePoster()
 │                     onApplyExample → applyQuickExample()
 │                     onReset → resetPoster()
 └── PosterCanvas   → renderiza prévia com poster + template
      └── handleExport → exportPosterAsPng()
```

## Tipos principais

- **`PosterState`** — Estado completo do cartaz (templateId, formatId, textos, cores, imagem).
- **`PosterTemplate`** — Definição do modelo (id, nome, layout, cores padrão).
- **`PosterFormat`** — Dimensões de exportação (square, story, a4).
- **`TemplateLayout`** — Tipo de layout visual (`promo`, `event`, `notice`, `social`).
- **`QuickExample`** — Textos prontos para preenchimento rápido.

## Renderização e exportação

A exportação PNG usa a API nativa `CanvasRenderingContext2D`:

1. Cria um `<canvas>` offscreen com as dimensões do formato escolhido.
2. Desenha o fundo com gradiente e efeitos de orbe.
3. Desenha texto com quebra automática de linha (`drawWrappedText`).
4. Desenha imagem do usuário (cover-fit) ou placeholder com ícone.
5. Converte o canvas para data URL e dispara o download.

Não há dependência de html2canvas ou bibliotecas similares — toda a renderização é manual via Canvas 2D, o que mantém o bundle pequeno e a exportação rápida.

## Persistência

O estado do cartaz é salvo automaticamente no `localStorage` sob a chave `fazcartaz.poster.v1`. Ao recarregar a página, o hook `usePosterState` recupera o último rascunho. Se os dados estiverem corrompidos, o estado padrão é usado como fallback.

## Deploy

O comando `npm run build:pages` gera os assets na pasta `docs/`. O GitHub Actions (`.github/workflows/ci.yml`) faz deploy automático para GitHub Pages a cada push na branch `main`.

## Testes

- **Unitários**: `templates.test.ts` (dados e funções de lookup).
- **Hook**: `usePosterState.test.tsx` (estado, localStorage, reset).
- **Componentes**: `TemplatePicker.test.tsx`, `EditorPanel.test.tsx`, `PosterCanvas.test.tsx`.
- **Utilidade**: `exportPoster.test.ts` (funções puras de exportação).
- **Integração**: `App.test.tsx` (fluxo completo do editor).

Todos os testes rodam com `npm test` (Vitest no modo single-run) e o CI executa em cada push e PR.
