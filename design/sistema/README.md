# Fluxo

O Fluxo é um instrumento de precisão para o dinheiro do mês. Ele mede, mostra a leitura e diz quanto ainda cabe. Tudo no app é desenhado como um bom aparelho de medição: escala clara, leitura grande, nada de enfeite.

## Princípios

1. **Uma leitura por tela.** Cada tela tem um número principal, grande, e o resto o explica. Se tudo é destaque, nada é.
2. **Medida antes de decoração.** Réguas finas, marcas de escala e algarismos tabulares no lugar de ilustração, degradê, listras e mascote.
3. **Todas as telas se comportam igual.** Mesmo cabeçalho, mesmo espaço entre seções, mesmo cartão, mesma linha de lista. Quem aprende uma tela aprende todas.
4. **Cor é informação.** Tinta marca a ação e o dado em foco. Verde, âmbar e vermelho só dizem estado, sempre com texto junto.
5. **Toque garantido.** Nenhum alvo menor que 44 px, nenhum texto abaixo de 4,5:1.

## Voz

Direta e calma, de quem sabe a conta. Frases curtas, números exatos, sem gíria e sem piada.

| Em vez de | Escreva |
| --- | --- |
| Dá uns R$ 90 por dia sem apertar. | Você pode gastar até R$ 90 por dia. |
| Segura firme! | O mês passou R$ 120 do teto. |
| Bora! | Fechar |
| 1 dias | Falta 1 dia |

Valores sempre com centavos quando importam, `R$` menor e mais claro que o número.

## Cor

Dois temas: **Papel** (claro) e **Noite** (escuro).

- `paper` é o fundo de toda tela. No claro é um papel quente, não branco.
- `card` é a superfície sólida dos cartões, com o filete `line` de 1 px. Sem sombra, sem vidro.
- `tinta` (#3B5285) é a marca: ações, aba ativa, dado em foco. Texto sobre ela usa `on-tinta`.
- `leitura` é a tinta das áreas grandes (o cartão de leitura). No escuro ela fica profunda (#24345A) em vez de clarear. No máximo **uma área grande de marca por tela**.
- `ink`, `ink-2` e `mute` são os três níveis de texto. `faint` nunca é texto.
- `pos`, `warn` e `neg` são estados, com fundos `*-soft` para selos.
- `sky` é a segunda série de um gráfico (previsto, mês anterior).

## Tipo

- **Geist** (Vercel) só no título da tela (`page-title`, 28 px, peso 600). É estreita: o título cabe em uma linha a 390 px. Em nenhum outro lugar.
- **Inter** em todo o resto. Números sempre com algarismos tabulares (`font-feature-settings: "tnum"`).
- Escala: 12 · 13 · 15 · 17 · 20 · 28 · 32 · 48. Nada fora dela.
- O número principal da tela usa `figure-hero` (48 px, peso 500). O símbolo `R$` vai a metade do tamanho, 62% de opacidade.

## Medidas

- Grade de 4 px. Margem lateral 16 px.
- **32 px entre seções, em toda tela.** 12 px do título da seção até o cartão.
- Cartão: raio 22 px, padding 20 px. Lista dentro do cartão: padding lateral 16 px, linhas de 56 px separadas pelo filete.
- Raios: 10 (azulejo, tecla), 16 (cartão interno), 22 (cartão), pílula (botões, chips, abas).
- Alvo de toque mínimo 44 px. Botão principal 52 px.

## Estrutura de toda tela

```
cabeçalho   rótulo 13 · título Geist 28 · uma ação à direita (44 px)
↓ 32
leitura     o número da tela (cartão de tinta ou cartão comum)
↓ 32
seção       título 17 + link · ↓ 12 · cartão
↓ 32
seção       …
```

Nada fica fora de uma seção. Nenhum cartão solto sem título, exceto a leitura.

## O medidor

A peça-assinatura. Uma régua em arco de 30 traços finos (3 px, pontas retas), com um traço maior a cada 5, como a escala de um instrumento. Os traços acesos são o que ainda cabe no teto. Ele aparece uma vez no app, no cartão de leitura do Início.

## Gráficos

Barras sólidas com raio de 4 px, a série em foco em `tinta` e as outras em `sunken`. Valor acima da barra em `body-strong`. Sem listras, sem degradê, sem pílula sobre a barra. Linhas com 2 px.

## Movimento

Movimento só confirma o que a pessoa fez ou o que mudou. Nada se move em loop.

- Entrada de tela: opacidade e 8 px de subida, 280 ms, curva de saída.
- Sheet: mola sem quique.
- Toque: escala 0,97.
- Números mudam com transição curta; gráficos crescem uma vez.
- Ícones fazem seu gesto uma vez, quando tocados.
- "Reduzir movimento" desliga tudo isso.

## Ícones

Traço de 1,75 px, pontas redondas, 20 px em linhas e 18 px em chips. Dentro de linhas, sempre num azulejo `sunken` de 40 px com raio 10.

## O que não usar

Mascote, emoji em interface, degradê, vidro, listras, sombra em cartão, mais de uma área grande de tinta por tela, Geist fora do título, texto em `faint`, cores de estado como enfeite.
