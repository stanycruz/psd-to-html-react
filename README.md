<h1 align="center">PSD TO HTML - REACT</h1>

<p align="center">Este repositório contém uma aplicação <b>React + TypeScript</b> criada com <b>Vite</b> para <b>converter PSD em HTML/CSS</b> (MVP).</p>

## 📦 Scripts
```bash
npm run dev       # vite
npm run build     # tsc -b && vite build
npm run lint      # eslint .
npm run preview   # vite preview
```

## 🧩 Dependências principais
- **Dependencies:** ag-psd, file-saver, jszip, react, react-dom
- **DevDependencies:** @eslint/js, @types/file-saver, @types/jszip, @types/node, @types/react, @types/react-dom, @vitejs/plugin-react, eslint, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, typescript, typescript-eslint, vite

## ⚙️ TypeScript
- JSX: `None`
- Strict mode: `None`

## 🛠️ Vite
- Configuração localizada em `vite.config.ts`.

## 📂 Estrutura de diretórios (parcial)
```
.gitignore
README.md
eslint.config.js
index.html
package-lock.json
package.json
public/vite.svg
src/App.tsx
src/components/PsdUploader.tsx
src/main.tsx
tsconfig.app.json
tsconfig.json
tsconfig.node.json
vite.config.ts
```

## 🧠 Como funciona (resumo)
1. O usuário seleciona um arquivo **`.psd`** pelo componente de upload.
2. O arquivo é lido em memória e processado via **`ag-psd`**.
3. As **camadas** são achatadas e listadas; camadas de **texto** têm o conteúdo extraído.
4. O botão **Exportar** gera um **`index.html`** e **`styles.css`**, compactados em **ZIP** para download.

## 🚀 Como rodar localmente
```bash
npm install
npm run dev
```

## 🧪 Build de produção
```bash
npm run build
npm run preview
```

## 💡 Observações importantes
- Este projeto **não importa** `ag-psd/initialize-canvas` no browser para evitar dependência nativa de Node (`canvas`).
- Por padrão, **camadas não textuais** são representadas como caixas tracejadas no HTML exportado.
- Rasterização de camadas/imagens não está incluída no MVP; pode ser adicionada em etapas futuras usando `<canvas>`.

## 🔮 Roadmap sugerido
- Exportar PNG por camada (canvas) e referenciar no HTML/CSS.
- Preservar tipografia (font family, weight, size, leading, tracking).
- Suporte a grupos, máscaras, blend modes e efeitos (shadow/gradient/stroke).
- Preview visual do layout exportado.
