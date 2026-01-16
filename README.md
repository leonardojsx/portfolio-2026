
# Portfolio 2026

Um portfólio moderno criado com React, TypeScript, Vite e Tailwind CSS.

Este é um projeto baseado no design "Portfolio Page Design" disponível no Figma.

## 🚀 Como rodar o projeto

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação e execução

1. **Instalar dependências:**
```bash
npm install
```

2. **Rodar em modo de desenvolvimento:**
```bash
npm run dev
```

3. **Acessar o projeto:**
Abra [http://localhost:5173](http://localhost:5173) no seu navegador

### Scripts disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run preview` - Visualiza a build de produção localmente
- `npm run lint` - Executa o linter

## 📁 Estrutura do projeto

```
src/
├── app/
│   ├── App.tsx                    # Componente principal
│   └── components/
│       ├── HeroSection.tsx        # Seção hero
│       ├── AboutSection.tsx       # Seção sobre
│       ├── ProjectsSection.tsx    # Seção de projetos
│       ├── TechStackSection.tsx   # Seção de tecnologias
│       ├── DifferentialsSection.tsx # Seção de diferenciais
│       ├── ContactSection.tsx     # Seção de contato
│       ├── ProjectCard.tsx        # Card de projeto
│       ├── figma/                 # Componentes do Figma
│       └── ui/                    # Componentes de UI (shadcn/ui)
├── styles/
│   ├── index.css                  # Estilos principais
│   ├── tailwind.css              # Configuração Tailwind
│   ├── theme.css                 # Variáveis de tema
│   └── fonts.css                 # Fontes customizadas
└── main.tsx                      # Ponto de entrada
```

## 🛠️ Tecnologias utilizadas

- **React 18** - Biblioteca para interfaces
- **TypeScript** - Tipagem estática
- **Vite** - Build tool moderna
- **Tailwind CSS** - Framework CSS utilitário
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones
- **shadcn/ui** - Componentes de UI

## 📦 Build para produção

Para criar uma build otimizada para produção:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

## 🎨 Customização

- **Cores e tema:** Edite `src/styles/theme.css`
- **Componentes:** Modifique os arquivos em `src/app/components/`
- **Estilos globais:** Edite `src/styles/index.css`

## 📝 Notas

- O projeto foi criado usando Figma Make
- Inclui componentes do shadcn/ui pré-configurados
- Configurado com TypeScript para melhor experiência de desenvolvimento
- Utiliza Tailwind CSS v4 com configurações modernas

## Link do projeto original

Design original disponível em: https://www.figma.com/design/s3jbpqoT721rFEuUwMRq2v/Portfolio-Page-Design
  