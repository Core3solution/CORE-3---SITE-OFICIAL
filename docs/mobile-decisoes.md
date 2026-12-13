# Mobile (abaixo de 820 px): decisões do Gustavo

Fonte única das decisões do redesenho do celular. O andamento fica em `docs/redesign-r2.md`; as pranchas em `design/referencias-mobile/`.

## Aprovado pelo usuário (12/12/2026)
- Margem lateral de 20 px.
- 52 px no começo e no fim de cada seção.
- Faixas de exemplo de ponta a ponta.
- Subtítulos em Inter 22.
- Planeta só na faixa que fecha o hero.
- Atendimento abre no estado final, com "Simular de novo".
- "Ver como fica no computador" fica de fora.
- Contador único em Problemas.
- Emenda B.
- CLARA A com teclado (convite + folha; implementada em `c165127`).
- "digitando…" em ~400 ms no celular.
- Botão do convite: "Solicitar diagnóstico".
- Rótulo "Fechar diagnóstico" só para leitor de tela.
- "Suas respostas (N)" **não** entra (texto novo).

## Decidido em 13/12/2026 (pranchas 10 e 11)
- Demos de Soluções: **10-A**, moldura de aparelho (implementada).
- "Nossas soluções": **11-B2**, um bloco por serviço com cabeçalho escuro (#07151D, linha ciano) e corpo claro (#EEF8FB) (implementada).

## Exceção proposta (aguarda confirmação do usuário)
- Texto decorativo dentro dos mockups de site com piso de 12 px; texto que o usuário precisa ler continua com 14 px ou mais.
- Aplicado só o que estava abaixo de 12 px e sobe para 12 (selo "Novo" etc.); o resto fica como está.

## Variantes escolhidas
| Seção | Variante |
|---|---|
| Hero | B |
| Problemas | B |
| Soluções | B |
| Operação | B-2 (quadro de oportunidades sempre visível) |
| Segmentos | B |
| Diagnóstico (CLARA) | A |
| FAQ, rodapé e menu | prancha 07 |

Rodapé: coluna Soluções com os 4 nomes da seção, cada um levando ao seu serviço; um só "Dúvidas", o da coluna Atendimento.

## Regra fixa
Desktop (820 px ou mais) não muda: 0 diferenças a 1440 e a 1024 em cada commit (`scripts/checks/desktop-igual.mjs`).
