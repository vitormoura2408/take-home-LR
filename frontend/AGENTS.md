# Órbita · frontend

Protótipo navegável do take-home "Recebimentos multi-moeda". Só UI: sem backend, sem chamadas de rede, dados mockados em `src/features/receive/constants.ts`.

## Comandos

- `npm run dev` sobe o app em http://localhost:3000 (testar com viewport de 390px).
- `npm run lint` roda o ESLint; `npx tsc --noEmit` checa os tipos; `npm run build` gera a produção.
- Deploy: `npx vercel --prod` (projeto já linkado em `.vercel/`).

## Stack

Next.js 16 (App Router, Turbopack), React 19, Tailwind 4, shadcn/ui sobre `@base-ui/react`, `@remixicon/react` para ícones, `motion` para transições. Fonte Space Grotesk via `next/font`. Tokens de cor, tipografia, espaçamento e raio vêm de `../design.md` e estão declarados em `src/app/globals.css`.

## Estrutura

- `src/app`: uma página por rota, fina, só compõe componentes. `template.tsx` faz a transição entre telas; `layout.tsx` fixa a largura de 390px.
- `src/features/receive`: tudo da feature. `components/` (telas e pedaços), `constants.ts` (moedas, meios, origens e recebimentos mockados), `schemas/` (tipos), `utils/` (formatação, parse e leitura da query string), `index.ts` como barrel.
- `src/components/shared`: peças reutilizadas entre telas (header, tab bar, bandeira, ícone do meio, botão de copiar, ticker de valor).
- `src/components/ui`: componentes shadcn e o `number-ticker` adaptado.
- `src/lib/constants/transaction-icons.ts`: mapa meio de pagamento → ícone Remix.

## Regras ao editar

- O estado do fluxo Receber vive na query string (`amount`, `currency`, `method`, `origin`). Sempre ler com `readCurrency`, `readMethod` e `readOrigin` de `utils`, nunca com cast direto.
- Valores em pt-BR via `formatMoney`; datas e horas em America/Sao_Paulo via `formatDate` e `formatDateTime`.
- Seguir `design.md`: grid de 8pt, sem eyebrows, sem sombras, só transform/opacity nas animações, `prefers-reduced-motion` respeitado.
- Links com `Button` do shadcn usam `render={<Link />}` e `nativeButton={false}`.
- Controles que não fazem parte do protótipo (Sacar, Enviar, busca, notificações, filtro, compartilhar, baixar comprovante) ficam `disabled`, não recebem handlers vazios.
- Sem comentários no código; sem novos pacotes sem necessidade.
