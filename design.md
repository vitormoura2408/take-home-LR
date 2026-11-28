# design.md — extraído de lootrush.com/tokens/s/deposit

Fonte: estilos computados da página (28/11/2026). Dark only. Layout inspirado na Revolut: uma coluna, saldo grande no topo, cards com borda sutil, listas com linhas de 56–64px, ações primárias cheias.

## Fundo e superfícies
| token | valor | uso |
|---|---|---|
| bg | #060613 | fundo da página |
| surface-1 | #15151F | card, input, sheet |
| surface-2 | #222230 | chip, pill, segmented control |
| surface-3 | #2D2D3F | hover de linha, divisor forte |
| overlay | rgba(0,0,0,0.5) | fundo de modal |
| border | rgba(255,255,255,0.08) | borda padrão de card |
| border-strong | #2D2D3F | borda de pill selecionada |
| divider | #181826 | inset 0 -1px 0 (linhas de lista) |

## Marca e estados
| token | valor | uso |
|---|---|---|
| accent | #7331FF | botão primário, link, foco |
| accent-pressed | #5823DB | :active / hover do primário |
| accent-soft | rgba(115,49,255,0.12) | fundo de badge accent |
| success | #22C55E | cleared, valor creditado |
| warning | #F5A524 | under_review, banner "a caminho" |
| danger | #F43F5E | reversed |
(success/warning/danger não existem no site, foram definidos no mesmo nível de saturação do accent.)

## Texto
| token | valor | uso |
|---|---|---|
| text | #FFFFFF | títulos, valores |
| text-2 | #B2B2C1 | corpo secundário |
| text-3 | #878796 | labels, metadados |
| text-4 | #676770 | placeholder, desabilitado |

## Tipografia
Família: "Space Grotesk", fallback system-ui. Pesos usados: 400, 500, 600, 700.

| papel | tamanho / altura | peso |
|---|---|---|
| display (saldo) | 36 / 40 | 700 |
| title | 18 / 24 | 700 |
| body | 16 / 24 | 400 |
| body-strong | 16 / 24 | 600 |
| label | 14 / 20 | 500 |
| caption | 12 / 16 | 400 |

Sem eyebrows acima de títulos. Letter-spacing 0 (o site não usa tracking).

## Espaçamento (8pt)
4, 8, 12, 16, 24, 32, 48. Padding de página 16. Padding de card 16. Gap entre cards 12. Gap entre seções 24.

## Raio
| token | valor | uso |
|---|---|---|
| r-sm | 4 | badge, checkbox |
| r-md | 8 | botão, input |
| r-lg | 12 | card, sheet |
| r-full | 9999 | pill, avatar, chip de moeda |

## Componentes observados
- Botão primário: bg accent, texto branco, 46px alto (48 no grid), radius 8, 16px horizontal, 16/700. `:active` → accent-pressed + scale(0.97).
- Botão secundário: bg surface-2, texto branco, 36px alto, radius 8, 14/500.
- Pill seletor (moeda): bg surface-2, borda 1px border-strong, radius full, 52px alto (48 no grid), ícone redondo 24 + label 16/400.
- Input de valor: sem caixa, número grande 36/700 em text, label 12 text-3 acima, placeholder "0" em text-4.
- Banner de aviso: surface-1, borda border, radius 12, título 14/600 + corpo 12 text-2.
- Tabs: texto 16/600, ativa em text com underline accent 2px, inativa em text-3.
- Sombras: nenhuma. Profundidade é feita por superfícies e bordas.

## Motion (Emil Kowalski)
- `--ease-out: cubic-bezier(0.23,1,0.32,1)`; press 120ms; sheet 320ms `cubic-bezier(0.32,0.72,0,1)`.
- Só transform/opacity. Sem animação em troca de tab.
- `prefers-reduced-motion`: desliga transições.

## Adições na revisão 2 (28/11/2026)
- display-xl: 48 / 56, peso 700, letter-spacing -0.5px. Só para o saldo na Home e o valor na tela Receber.
- Gradiente do topo da Home: linear-gradient(180deg, rgba(115,49,255,0.28) 0%, rgba(115,49,255,0.08) 60%, transparent 100%). Único gradiente permitido.
- Bandeiras: `public/flags/{br,us,eu}.svg`, sempre redondas (object-fit: cover), 16 em listas, 24 em seletores, 32 no valor em destaque.
- Ícones de meio de pagamento: Remix (`@remixicon/react`), mapeados em `src/lib/constants/transaction-icons.ts`: Pix → PixOutlineIcon, ACH → RiBankLine, Wire → RiArrowLeftRightFill, Swift → RiGlobalLine, SEPA → RiMoneyEuroBoxLine. Sempre 24px (o símbolo Pix não pode ser menor que 24).
- Avatar de linha de movimentação: o ícone do meio (24) dentro de um círculo 40 surface-2, como o produto faz.
- Stack "A caminho": card 1 completo; cards 2 e 3 como faixas de 48px, inset 8 e 16, margin-top -8, fundos #111119 e #0C0C16, só raio inferior.
