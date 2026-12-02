# docs/deploy.md — checklist de publicação (Netlify + Registro.br)

Para: Gustavo Rodrigues (técnico). Nada aqui foi executado; o agente não publica nem mexe em DNS.

## 0. Antes de publicar (bloqueios)
- [ ] Política de privacidade sem `[PREENCHER]` e revisada (`grep -n PREENCHER site/privacidade.html` vazio).
- [ ] Destino dos leads decidido. Se for Netlify Forms: ativar a detecção (passo 2) e trocar `LEADS = { netlify: false` para `true` em `site/app.js`.
- [ ] Domínio principal escolhido (passo 1) e trechos do passo 4 aplicados.

## 1. Escolher o domínio principal
O domínio `core3solution.com.br` está registrado no Registro.br. Escolha **um** como principal; o outro redireciona com 301.

| Opção | DNS no Registro.br | Observação |
|---|---|---|
| **A — `www.core3solution.com.br`** (recomendada pelo Netlify para DNS externo) | `www` → CNAME para `<nome-do-site>.netlify.app`; raiz → registro A para o load balancer do Netlify | o CNAME acompanha a CDN do Netlify; a raiz só redireciona |
| B — `core3solution.com.br` | raiz → registro A para o load balancer do Netlify; `www` → CNAME para `<nome-do-site>.netlify.app` | tudo depende do registro A |

O IP do load balancer aparece no painel do Netlify em *Domain management → Add domain* (confira lá; não copie de tutorial antigo).

## 2. Netlify (painel)
1. *Add new project → Import from Git →* `Core3solution/CORE-3---SITE-OFICIAL`, branch `main`.
2. Build: **sem comando de build**; publish directory `site` (já está em `netlify.toml`).
3. *Forms → Enable form detection* (só se o envio da CLARA for ligado). Depois do deploy, o form `diagnostico-clara` deve aparecer em *Forms*.
4. *Forms → Form notifications → Add notification → Email notification*: destino `c3tec.solution@gmail.com`, form `diagnostico-clara`. (Endereço fora do time pode precisar confirmar o convite.)
5. *Domain management → Add a domain*: adicione o principal e depois o alternativo. Com DNS externo, o Netlify mostra os registros a criar.
6. *HTTPS*: depois que o DNS propagar, *Verify DNS configuration* e *Provision certificate* (Let's Encrypt, gratuito).

## 3. Registro.br (zona DNS, modo avançado)
1. registro.br → entrar → domínio `core3solution.com.br` → *DNS → Configurar zona DNS* (modo avançado; usar os servidores DNS do próprio Registro.br).
2. Crie os registros que o Netlify mostrou no passo 2.5:
   - Opção A: `www` CNAME `<nome-do-site>.netlify.app.` e raiz (vazio/@) A `<IP do load balancer>`.
   - Opção B: igual; muda só qual o Netlify trata como principal.
3. Remova registros A/CNAME antigos que conflitem (ex.: página "em construção").
4. Propagação: minutos a algumas horas. Teste com `nslookup www.core3solution.com.br` e `nslookup core3solution.com.br`.

## 4. Trechos que dependem do domínio (aplicar antes do deploy)
Troque `DOMINIO` por `www.core3solution.com.br` (opção A) ou `core3solution.com.br` (opção B).

**`site/index.html`**: no lugar do comentário "Dependem do domínio principal…":
```html
<link rel="canonical" href="https://DOMINIO/">
<meta property="og:url" content="https://DOMINIO/">
<meta property="og:image" content="https://DOMINIO/assets/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Logotipo da CORE 3 sobre o horizonte da Terra">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","name":"CORE 3","url":"https://DOMINIO/","logo":"https://DOMINIO/assets/c3-logo-full.png","sameAs":["https://www.instagram.com/core3.solutions/"]}
</script>
```
(Adicione a `sameAs` os perfis de LinkedIn/YouTube/TikTok quando existirem.)

**`site/privacidade.html`**: `<link rel="canonical" href="https://DOMINIO/privacidade.html">`

**`site/robots.txt`**: troque as duas linhas comentadas do fim por `Sitemap: https://DOMINIO/sitemap.xml`

**`site/sitemap.xml`** (arquivo novo):
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://DOMINIO/</loc></url>
  <url><loc>https://DOMINIO/privacidade.html</loc></url>
</urlset>
```

## 5. Depois do deploy
- Abrir `https://DOMINIO/` e o alternativo (deve redirecionar com 301): `curl -sI https://core3solution.com.br | head -3`.
- Conferir cabeçalhos: `curl -sI https://DOMINIO/ | grep -i "x-content-type\|referrer\|permissions\|content-security"`.
- Fazer um diagnóstico de teste na CLARA e confirmar: submissão em *Forms* + e-mail de aviso recebido.
- Pré-visualização de link: colar a URL no WhatsApp/LinkedIn e ver a imagem `og-image.jpg`.
- Ler os relatórios da CSP Report-Only no console do navegador antes de torná-la obrigatória.
