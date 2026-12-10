# docs/quality.md — checagens e como rodá-las

Rode da raiz do repositório (Git Bash). Todas são só leitura.

## 1. Sintaxe e estrutura
```bash
node --check site/app.js && node --check site/dc-lite.js           # JS válido
grep -oi '<!doctype' site/index.html | wc -l                        # esperado: 1
grep -o '</html>' site/index.html | wc -l                           # esperado: 1
grep -o 'lang="pt-BR"' site/*.html                                  # todas as páginas
```

## 2. Conteúdo proibido / placeholders
```bash
grep -ri "prévia\|ainda não informado" site/                        # contatos: deve voltar vazio (exceções no PR)
grep -rn "PREENCHER" site/                                          # só na política, até completar os dados
```

## 3. Ícones e imagens
```bash
grep -rl c2pa site/assets/icons | wc -l                             # esperado: 0
du -sb site/assets/icons                                            # tamanho da pasta
```

## 4. Navegador (console, rede, peso, screenshots)
```bash
node scripts/medir.mjs <rotulo>                                     # sobe o servidor em primeiro plano, abre 1440 e 390 px
REDUCE=1 SHOTS=1 node scripts/medir.mjs <rotulo>                    # determinístico: reduced motion + screenshot a cada passo de rolagem
```
Requer Python e Google Chrome (caminho via `CHROME=` se for outro). Saída: JSON no terminal + `result.json` e screenshots em `<tmp>/core3-medicoes/<rotulo>/`.
Cada resultado traz: bytes transferidos por tipo, requisições com falha, console, exceções, violações de CSP (`csp`) e CLS (`cls.load` na carga, `cls.total` somado durante a rolagem).
Esperado: `exceptions: []`, `failed: []`, nenhum `console` de erro.

Opções (variáveis de ambiente):
| Variável | Efeito |
|---|---|
| `REDUCE=1` | emula `prefers-reduced-motion: reduce` (screenshots determinísticos) |
| `SHOTS=1` | screenshot a cada passo da rolagem (comparar versões ao pixel) |
| `NOJS=1` | JavaScript desligado (testa o `<noscript>`) |
| `CHECK=arquivo.mjs` | roda verificações na página (ver abaixo) |
| `SERVER=scripts/servidor-teste.py` | servidor que aceita POST (simula Netlify Forms) e, com `NETLIFY_TOML=netlify.toml`, envia os cabeçalhos do toml |

Verificação completa (menu, Esc, Tab com foco visível, Enter/Espaço na CLARA, links, CLARA de ponta a ponta, cabeçalhos/CSP):
```bash
NETLIFY_TOML=netlify.toml SERVER=scripts/servidor-teste.py CHECK=scripts/checks/verificacao.mjs node scripts/medir.mjs verif
```
Testar o envio da CLARA ligado: copie `site/` para uma pasta temporária, troque `LEADS = { netlify: false` por `true` e rode com `SERVER=scripts/servidor-teste.py CHECK=scripts/checks/clara.mjs` (sucesso) e `POST_STATUS=500` (falha). Os POSTs ficam em `%TEMP%/core3-posts.log`.

Variação conhecida entre rodadas (medida também no site antigo, 02/12/2026): `cls.load` em 390 px oscila entre 0 e ~0,011 e uma captura de 1440 px (`1440-s05.png`) pode diferir. Rode de novo antes de concluir que algo mudou.

Comparar duas versões ao pixel: rode `REDUCE=1 SHOTS=1` em cada uma e compare os PNGs. Rodadas do mesmo código podem variar no anti-aliasing de texto em 1440 px; repita antes de concluir que algo mudou.

## 5. Manual (antes de cada lançamento)
- Celular real (iPhone e Android): CLARA, campos sem zoom ao focar, menu.
- 1440 px e 390 px: menu, todas as seções, CLARA do início ao fim, links de contato, privacidade.
- Teclado: Tab percorre tudo com foco visível, Enter ativa, Esc fecha o menu móvel e devolve o foco ao botão que o abriu (`app.js:133`).
- Reduced motion (DevTools → Rendering → `prefers-reduced-motion: reduce`): nada se move, conteúdo todo visível.

## 6. Revisões por skill (só leitura, achados vão para o PR)
```bash
python -m http.server 8080 --directory site        # em outro terminal
DO_NOT_TRACK=1 .claude/skills/impeccable/scripts/impeccable.cmd detect --json --viewport 1440x900 http://localhost:8080/
DO_NOT_TRACK=1 .claude/skills/impeccable/scripts/impeccable.cmd detect --json --viewport 390x844 http://localhost:8080/
```
No Claude Code: `/impeccable audit` na home; skills `review-animations`, `fix-layout-shift`, `web-design-guidelines` (home e CLARA).
Achados que mexem em cor, fonte, selo ou estilo de animação são **decisão de marca** (ver `DESIGN.md`).
