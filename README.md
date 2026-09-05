# Gopportunities Web

Frontend do Gopportunities, uma plataforma para conectar candidatos e empresas a oportunidades profissionais.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS

## Desenvolvimento

```bash
pnpm install
pnpm dev
```

O servidor de desenvolvimento fica disponível em `http://localhost:5173`.

## Scripts

```bash
pnpm build      # gera o build de producao
pnpm typecheck  # valida os tipos sem emitir arquivos
pnpm check      # executa typecheck e build
pnpm lint       # executa o Oxlint
pnpm lint:fix   # corrige problemas suportados pelo Oxlint
pnpm preview    # serve o build localmente
pnpm format     # formata os arquivos com Prettier
pnpm format:check # verifica a formatacao sem alterar arquivos
```

## Estrutura

- `src/app`: composição dos providers e roteamento da aplicação.
- `src/components`: componentes compartilhados entre domínios, como ícones.
- `src/pages`: telas agrupadas por domínio (`auth`, `candidate` e `company`).
- `src/pages/candidate`: componentes específicos do fluxo de oportunidades do candidato.
- `src/pages/company`: componentes específicos do fluxo de recrutamento da empresa.
- `src/ui.tsx`: componentes de interface reutilizáveis.
- `src/layout.tsx`: estrutura compartilhada das páginas autenticadas.
- `src/context.tsx`: estado global da sessão, navegação e notificações.
- `src/data.ts`: dados de demonstração, isolados da camada de apresentação.
- `src/theme.tsx`: provider e estado do tema visual.

Os imports internos usam o alias `@/`, configurado no `tsconfig.json` e no Vite, para evitar caminhos relativos frágeis conforme a estrutura cresce.
