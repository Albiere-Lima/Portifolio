# Portfólio Pessoal - GitHub Pages

Site estático de Portfólio pessoal com React, Vite e Tailwind CSS.

## 🚀 Deploy para GitHub Pages

### Passo 1: Configurar nome do repositório
Altere o nome do repositório para: `Portifolio`

### Passo 2: Configurar GitHub Pages
1. Acesse as **Settings** do repositório
2. Em **Pages**, selecione:
   - **Source**: `GitHub Actions`
   - Ou `Deploy from a branch` → `main` → `/ (root)`

### Passo 3: Deployment via gh-pages
Instale gh-pages e faça o deploy:

```bash
npm install --save-dev gh-pages
npm run deploy
```

### Passo 4: Configurar redirect (opcional)
Para URLs amigáveis, crie um arquivo `public/_redirects` (se usando Netlify) ou configure no GitHub Pages Settings.

## 🛠️ Desenvolvimento Local

```bash
npm install      # Instala dependências (inclui gh-pages)
npm run dev      # Desenvolvimento em http://localhost:5173
npm run build    # Build para produção (saída em /dist)
npm run preview  # Preview da build localmente
npm run deploy   # Build + deploy para GitHub Pages
```

## 📁 Estrutura do projeto

- `src/App.tsx` - Componente principal com todas as seções
- `src/data.ts` - Todos os dados do portfólio (editar aqui para atualizar)
- `src/index.css` - Estilos globais com Tailwind CSS v4
- `index.html` - HTML shell com meta tags para SEO
- `public/Albiere.jpeg` - Foto do autor
- `public/favicon.png` - Ícone do site

## 🎨 Personalização

Edite `src/data.ts` para atualizar:
- Dados pessoais (`person`)
- Informações de contato (`contact`)
- Projetos (`projects`)
- Habilidades (`skills`)
- Timeline de experiênções (`timeline`)

## 🔧 Tecnologias

- **React 19** + React DOM 19 (componentes funcionais)
- **Vite 8** (build e dev server rápido)
- **TypeScript 5.7** (tipagem estática)
- **Tailwind CSS v4** (estilização utility-first)
- **lucide-react** (ícones customizados)

## 📊 SEO e Metadados

O `index.html` inclui:
- Meta descrição e autor
- Open Graph tags (título, descrição, imagem)
- Twitter Cards
- Favicon e Apple Touch Icon

## 🌐 URLs

- **Portfólio**: https://albiere-lima.github.io/Portifolio/
- **GitHub**: https://github.com/Albiere-Lima
- **LinkedIn**: https://linkedin.com/in/albiere-lima-65b717315

## 📝 Notas de Deploy

1. Após o primeiro deploy, GitHub Pages pode demorar alguns minutos para ficar ativo
2. As URLs dos projetos no `data.ts` devem apontar para os repositórios corretos
3. Para mudar o título do site, edite o `<title>` no `index.html`
4. O avatar deve estar em `public/Albiere.jpeg`