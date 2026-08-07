# 🖼️ FazCartaz — Gerador de Cartazes

> MVP funcional para criar cartazes rápidos para promoções, eventos, avisos e redes sociais.

O **FazCartaz** é uma ferramenta web simples para quem precisa criar um cartaz bonito em poucos cliques, sem depender de editores complexos.

## 🌐 Demonstração

Acesse: **https://alexsantossp71.github.io/fazcartaz/**

## ✨ Funcionalidades do MVP

- ✅ 9 modelos iniciais:
  - Promoção de Mercado
  - Oferta da Semana
  - Produto para WhatsApp
  - Evento / Aniversário
  - Festa Junina
  - Culto / Encontro
  - Aviso / Comunicado
  - Aviso Escolar
  - Card para Rede Social
- ✅ Edição de título, descrição, selo/data, preço/chamada e rodapé
- ✅ Textos rápidos para preencher cartazes em poucos cliques
- ✅ Escolha de cores de fundo, destaque e texto
- ✅ Upload opcional de imagem
- ✅ Prévia em tempo real
- ✅ Formatos de saída:
  - Post quadrado — 1080x1080
  - Story/Status — 1080x1920
  - A4 vertical — 794x1123
- ✅ Exportação em PNG
- ✅ Salvamento automático do rascunho no navegador via `localStorage`

## 🛠️ Tecnologias

- React
- TypeScript
- Vite
- CSS moderno
- Canvas API para exportação PNG

## 🚀 Como executar localmente

```bash
# Instale as dependências
npm install

# Rode em modo desenvolvimento
npm run dev

# Gere a versão de produção
npm run build
```

Depois de iniciar o servidor de desenvolvimento, acesse o endereço informado pelo Vite no navegador.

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

- [x] Criar layout do editor de cartazes
- [x] Templates prontos iniciais
- [x] Exportação em imagem PNG
- [ ] Melhorar a fidelidade visual da exportação
- [ ] Adicionar mais templates brasileiros
- [ ] Adicionar exportação em PDF
- [ ] Criar modo “cartaz em 30 segundos”
- [ ] Publicar demo online

## 👤 Autor

**Alexandre Ramos** — [github.com/Alexsantossp71](https://github.com/Alexsantossp71)

## 📄 Licença

Este projeto está sob a licença MIT.
