# Take-home · Recebimentos multi-moeda (Órbita)

Protótipo navegável da feature "Receber pagamentos": Home com saldo em dólar e recebimentos a caminho, fluxo Receber (valor, moeda, meio, origem e dados bancários de uso único) e detalhe do recebimento. Só UI, com dados mockados.

- Documento da entrega (resumo, discovery e arquitetura): [Entrega Órbita.pdf](./Entrega%20%C3%93rbita.pdf)
- App publicado: https://orbita-takehome.vercel.app/
- Código: `frontend/` (Next.js 16, React 19, Tailwind 4, shadcn/ui, Remix Icon)
- Tokens e regras de design: `design.md`

## Rodando localmente

Requisitos: Node 20 ou mais novo.

```bash
cd frontend
npm install
npm run dev
```

Abra http://localhost:3000 com o viewport em 390px (ou no celular, na mesma rede). `npm run build` gera a versão de produção e `npm run lint` roda o ESLint.

## Rotas

| Rota | Tela |
|---|---|
| `/` | Home: saldo disponível, "A caminho" e movimentações |
| `/receber` | Valor, moeda e meio de pagamento |
| `/receber/origem` | De onde vem o dinheiro |
| `/receber/dados` | Dados bancários de uso único |
| `/a-caminho` | Recebimentos em análise |
| `/recebimentos/[id]` | Detalhe do recebimento |

## Estrutura

Organização por feature: `src/app` (páginas finas), `src/features/receive` (components, constants com os mocks, schemas, utils e barrel), `src/components/shared` e `src/components/ui` (shadcn), `src/lib/constants/transaction-icons.ts` (ícones Remix por meio de pagamento).
