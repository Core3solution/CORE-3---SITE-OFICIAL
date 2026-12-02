# AGENTS.md — CORE 3, site oficial

Instruções para agentes de código (Claude Code e outros). Curto de propósito.

## Stack real
- Site **estático**: HTML + CSS + JS puro. **Sem build, sem framework, sem bundler, sem dependência de produção.**
- `site/` é a **fonte da verdade** desde 02/12/2026 (ver `docs/setup.md`, seção "Fonte da verdade"). É a pasta publicada pelo Netlify.
- Bibliotecas vendorizadas: GSAP + ScrollTrigger em `site/assets/vendor/`. Fontes: Google Fonts (Orbitron + Inter).

## Servir localmente
```
python -m http.server 8080 --directory site
```
Abra http://localhost:8080. Rode em primeiro plano, sem esconder a saída.

## Onde fica cada coisa
| Caminho | O quê |
|---|---|
| `site/index.html` | casca: metadados, fontes, CSS base e keyframes, ordem dos scripts |
| `site/app.js` linha 1 | **template inteiro da Home (~177 KB numa linha só)** |
| `site/app.js` linha 3 em diante | lógica da Home (estado, CLARA, animações), GlassCube, ChromeKnot |
| `site/dc-lite.js` | mini-runtime: `<sc-if>`, `<sc-for>`, `{{ }}`, handlers `on*`, diffing |
| `site/assets/` | imagens, `hero/`, `icons/` (Lucide; `cy/` e `cyd/` = versões ciano) e `vendor/` |
| `site/privacidade.html`, `site/404.html` | páginas avulsas no mesmo visual |
| `site/__forms.html` | só para a Netlify detectar o formulário da CLARA. **Não apagar.** |
| `netlify.toml` | publicação (`publish = "site"`), cabeçalhos e cache |
| `PRODUCT.md`, `DESIGN.md` | produto e identidade visual (decisões de marca) |
| `docs/` | `setup.md` (ferramentas e pendências), `quality.md` (checagens), `deploy.md` (publicação) |
| `scripts/` | `medir.mjs` (medição no Chrome), `checks/`, `servidor-teste.py` |
| `.claude/` | skills e agentes de revisão (instalados com `--copy`; ver `skills-lock.json`) |
| `chats/`, `project/uploads/` | **temporários**: saem da branch `limpeza-estrutura` quando os sócios confirmarem que salvaram no Drive |

## Regras
- **Não publicar, não fazer deploy, não mexer em DNS, não fazer merge na `main` sem pedido explícito.** Entregue em branch + PR.
- Linha 1 do `app.js`: edite **só por substituição exata de trechos**, nunca reescreva a linha. Depois de cada edição, confira com `grep` (e `node --check site/app.js`).
- Meça antes de mudar e mostre antes/depois com comandos reais. Separe **fato, suposição e decisão**.
- Menor mudança completa. Sem framework, bundler, dependência de produção ou serviço pago.
- **Não inventar** números, links, preços, endereço, CNPJ, depoimentos nem texto jurídico. Faltou dado: esconda o elemento e registre a pendência em `docs/setup.md`.
- Identidade aprovada (layout, cores, fontes, animações): **não mudar sem pedido**. Ver `DESIGN.md`.
- Um commit por item, mensagem em português dizendo o quê e por quê.
- `site/assets/` tem cache de 1 ano (`netlify.toml`) e os nomes não têm hash: ao trocar o conteúdo de um arquivo, **mude o nome**.
- **Nada de backup nem versão antiga no repositório; versão é commit; asset novo só entra se for usado.** Exceções: o logo oficial (`c3-logo-full.png`) e arquivos já planejados em `docs/deploy.md` (ex.: `og-image.jpg`). Arquivo em espera (aguardando o design) fica registrado em `docs/setup.md`.
- Skills de design/animação em `.claude/skills/` servem para **revisar**. Mudança visual só com pedido.
