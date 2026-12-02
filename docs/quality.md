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
Requer Python e Google Chrome (caminho via `CHROME=` se for outro). Saída: JSON no terminal + screenshots em `<tmp>/core3-medicoes/<rotulo>/`.
Esperado: `exceptions: []`, `failed: []`, nenhum `console` de erro.

## 5. Manual (antes de cada lançamento)
- 1440 px e 390 px: menu, todas as seções, CLARA do início ao fim, links de contato, privacidade.
- Teclado: Tab percorre tudo com foco visível, Enter ativa, Esc fecha o menu móvel.
- Reduced motion (DevTools → Rendering → `prefers-reduced-motion: reduce`): nada se move, conteúdo todo visível.

## 6. Revisões por skill (só leitura, achados vão para o PR)
- `impeccable detect http://localhost:8080` e `/impeccable audit` na home.
- `review-animations`, `fix-layout-shift`, `web-design-guidelines` (home e CLARA).
