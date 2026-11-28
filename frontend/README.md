# Órbita · Receber pagamentos (protótipo)

Protótipo navegável do take-home "Recebimentos multi-moeda". Só UI: dados mockados em `src/features/receive/constants.ts`, sem backend.

```bash
npm install
npm run dev
```

Abra http://localhost:3000 com o viewport em 390px. Versão publicada: https://orbita-takehome.vercel.app/

Rotas: `/` (Home), `/receber`, `/receber/origem`, `/receber/dados`, `/a-caminho`, `/recebimentos/[id]`.

Organização por feature: `src/app` (páginas finas), `src/features/receive` (components, constants, schemas, utils, barrel), `src/components/shared` e `src/components/ui` (shadcn), `src/lib/constants/transaction-icons.ts` (ícones Remix por meio de pagamento).
