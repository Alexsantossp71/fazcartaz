# Guia de Contribuição — FazCartaz

Obrigado pelo interesse em contribuir! Este guia descreve como configurar o ambiente, desenvolver e enviar alterações.

## Pré-requisitos

- **Node.js** 20 ou superior
- **npm** 10 ou superior
- **Git**

## Configuração local

```bash
# Clone o repositório
git clone https://github.com/Alexsantossp71/fazcartaz.git
cd fazcartaz

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O app estará disponível em `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento (Vite) |
| `npm run build` | Build de produção (tsc + Vite) |
| `npm run build:pages` | Build para GitHub Pages (output em `docs/`) |
| `npm run preview` | Prévia do build de produção |
| `npm test` | Executa os testes (Vitest single-run) |
| `npm run test:watch` | Testes no modo watch |

## Estrutura do projeto

- `src/components/` — Componentes React da interface.
- `src/data/` — Modelos de cartaz, formatos e textos rápidos.
- `src/hooks/` — Hooks customizados (gerenciamento de estado).
- `src/types/` — Definições TypeScript.
- `src/utils/` — Funções utilitárias (exportação PNG).
- `src/test/` — Arquivos de configuração de teste.

## Padrões de código

- **TypeScript strict** — Todas as variáveis e funções devem ter tipos explícitos.
- **Nomenclatura** — Componentes em PascalCase, funções e variáveis em camelCase, constantes em UPPER_SNAKE_CASE.
- **CSS** — BEM methodology (`bloco__elemento--modificador`).
- **Imports** — Caminhos relativos sem aliases. Tipos importados com `import type`.

## Adicionando um novo modelo de cartaz

1. Defina o template em `src/data/templates.ts` dentro do array `templates`:
   ```ts
   {
     id: 'novo-modelo',
     name: 'Nome do Modelo',
     category: 'Categoria',
     description: 'Descrição curta do modelo.',
     icon: '🎯',
     layout: 'promo', // 'promo' | 'event' | 'notice' | 'social'
     defaults: {
       title: 'TÍTULO PADRÃO',
       subtitle: 'Descrição padrão do cartaz.',
       highlight: 'SELO',
       price: 'R$ 0,00',
       footer: 'Rodapé padrão',
       backgroundColor: '#1a1a2e',
       accentColor: '#e94560',
       textColor: '#ffffff',
     },
   }
   ```

2. Se necessário, adicione o layout correspondente em `src/components/PosterCanvas.tsx`.

3. Adicione testes em `src/data/templates.test.ts` para validar o novo template.

## Adicionando um novo formato de exportação

1. Adicione o formato ao array `formats` em `src/data/templates.ts`:
   ```ts
   {
     id: 'novo-formato',
     name: 'Nome do formato',
     description: 'Descrição',
     width: 1200,
     height: 675,
   }
   ```

2. Atualize o tipo `PosterFormat['id']` em `src/types/poster.ts`.

## Escrevendo testes

- Use **Vitest** como framework de testes e **Testing Library** para testes de componentes.
- Os testes de componentes devem focar no comportamento do usuário (renderização, interação, acessibilidade).
- Use `screen.getByRole`, `screen.getByLabelText` e `screen.getByText` como seletores preferenciais.
- Testes de funções puras (como as de `exportPoster.ts`) devem validar entradas e saídas.

Exemplo de teste de componente:
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TemplatePicker } from './TemplatePicker';

describe('TemplatePicker', () => {
  it('renderiza o título da seção', () => {
    render(<TemplatePicker selectedTemplateId="mercado" onSelect={() => {}} />);
    expect(screen.getByRole('heading', { name: 'Escolha um modelo' })).toBeInTheDocument();
  });
});
```

## Fluxo de trabalho com Git

1. Crie uma branch descritiva a partir de `main`:
   ```bash
   git checkout -b feature/nome-da-feature
   ```
2. Faça commits com mensagens claras.
3. Abra um Pull Request para `main`.
4. Aguarde a aprovação do CI e do code review.

## Reportando problemas

Abra uma **issue** no repositório descrevendo:
- O comportamento esperado vs. o observado.
- Passos para reproduzir.
- Capturas de tela, se aplicável.
- Navegador e versão utilizados.

## Licença

Este projeto está licenciado sob a MIT License. Veja o arquivo `LICENSE` para mais detalhes.
