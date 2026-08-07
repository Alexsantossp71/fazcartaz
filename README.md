# 🖼️ FazCartaz — Gerador de Cartazes

[![Licença: MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-blue.svg)](LICENSE)
[![Demo](https://img.shields.io/badge/Demo-GitHub%20Pages-2ea44f)](https://alexsantossp71.github.io/fazcartaz/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)

Crie cartazes bonitos em poucos cliques — promoções, eventos, avisos e posts para redes sociais — sem depender de editores complexos. Escolha um modelo, personalize os textos e as cores e baixe em PNG.

## 🌐 Demonstração

Acesse: **https://alexsantossp71.github.io/fazcartaz/**

## ✨ Funcionalidades

- ✅ **9 modelos iniciais**:
  - Promoção de Mercado · Oferta da Semana · Produto para WhatsApp
  - Evento / Aniversário · Festa Junina · Culto / Encontro
  - Aviso / Comunicado · Aviso Escolar · Card para Rede Social
- ✅ Edição de título, descrição, selo/data, preço/chamada e rodapé
- ✅ Textos rápidos para preencher cartazes em poucos cliques
- ✅ Escolha de cores de fundo, destaque e texto
- ✅ Upload opcional de imagem
- ✅ Prévia em tempo real
- ✅ Formatos de saída:
  - Post quadrado — 1080×1080 (Instagram, WhatsApp e Facebook)
  - Story/Status — 1080×1920 (Stories e status do WhatsApp)
  - A4 vertical — 794×1123 (impressão simples)
- ✅ Exportação em PNG
- ✅ Salvamento automático do rascunho no navegador via `localStorage`

## 🛠️ Tecnologias

- React 19
- TypeScript (strict)
- Vite
- Canvas API (exportação PNG)
- CSS moderno

## 🚀 Como executar localmente

```bash
# Instale as dependências
npm install

# Rode em modo desenvolvimento
npm run dev

# Gere a versão de produção
npm run build

# Pré-visualize a versão de produção
npm run preview
```

Depois de iniciar o servidor de desenvolvimento, acesse o endereço informado pelo Vite no navegador.

## 🚢 Deploy

O site é publicado no **GitHub Pages** a partir da pasta `docs/` da branch `main`.

Para atualizar o site após alterações:

```bash
npm run build:pages      # gera a pasta docs/ com o build
git add docs && git commit -m "build: atualiza site"
git push origin main
```

## 📁 Estrutura principal

```txt
src/
├── components/
│   ├── EditorPanel.tsx
│   ├── PosterCanvas.tsx
│   └── TemplatePicker.tsx
├── data/
│   └── templates.ts
├── hooks/
│   └── usePosterState.ts
├── types/
│   └── poster.ts
├── utils/
│   └── exportPoster.ts
├── App.tsx
├── main.tsx
└── styles.css
```

## 🧭 Roadmap

- [x] Editor de cartazes
- [x] Templates prontos iniciais
- [x] Exportação em imagem PNG
- [x] Demo publicada no GitHub Pages
- [ ] Deploy automático via GitHub Actions (CI)
- [ ] Melhorar a fidelidade visual da exportação
- [ ] Adicionar mais templates brasileiros
- [ ] Adicionar exportação em PDF
- [ ] Criar modo "cartaz em 30 segundos"

## 👤 Autor

**Alexandre Ramos** — [github.com/Alexsantossp71](https://github.com/Alexsantossp71)

## 📄 Licença

Este projeto está sob a licença MIT.
