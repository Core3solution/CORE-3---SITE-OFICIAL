# PRODUCT.md — CORE 3

Legenda: **[site]** está no site hoje · **[prompt]** veio do briefing de lançamento (02/12/2026) · **[suposição]** inferido, precisa de confirmação.

## O que é
CORE 3 oferece tecnologia para pequenas e médias empresas: sites, anúncios (tráfego pago), automação de atendimento e um sistema de gestão (clientes, vendas, compras, estoque, financeiro, resultados), com suporte contínuo depois da entrega. **[site]**
Assinatura: "Tecnologia que impulsiona seu negócio" / "Tecnologia com propósito". **[site]**

## Público e segmentos
- Segmentos citados: **Clínicas e Saúde, Imobiliárias, Comércios, Prestadores de Serviços** e "Outro segmento". **[site]**
- Tamanho de equipe considerado: só o dono, 2–9, 10–49, 50+. **[site]**
- Dor principal comunicada: improviso, oportunidades perdidas, atendimento desorganizado, falta de visão de gastos e resultados. **[site]**
- Público majoritariamente pequenas empresas brasileiras, decisor = dono/sócio. **[suposição]**

## Objetivo do site
Gerar **diagnóstico** (via CLARA) e **contato** comercial. **[prompt]**
Métrica de sucesso: diagnósticos concluídos e contatos recebidos. **[suposição]** (não há analytics instalado.)

## Fluxos
1. **CLARA (diagnóstico guiado)** — chat em 5 etapas: desafio → empresa (segmento, equipe) → 2 perguntas condicionais → direcionamento por regras simples → contato (nome, empresa, telefone, e-mail, preferência, consentimento). **[site]**
   - Hoje o direcionamento é por regras fixas; **não é IA**. `chatType()` em `site/app.js` é o ponto previsto para a futura IA. **[site]**
   - Envio do lead: código do Netlify Forms preparado, **desligado** (`LEADS.netlify = false`) até decidirem o destino e completarem a política de privacidade. **[prompt/decisão pendente]**
2. **WhatsApp** — botões "Converse com a nossa especialista" e "Conversar no WhatsApp". **Número não informado → botões ocultos.** **[prompt]**
3. **E-mail** — `c3tec.solution@gmail.com` (mailto). **[prompt]**
4. **Redes** — Instagram `https://www.instagram.com/core3.solutions/`. LinkedIn, YouTube, TikTok não informados → ocultos. **[prompt]**

Agente apresentado hoje: só a **CLARA** (comercial, diagnóstico funcional no site). **MAX** (estratégia) e **CORE** (desenvolvimento) **não aparecem no site**: o template não renderiza a seção de agentes. Os dados e as imagens (`max.png`, `core.png`) ficam guardados; **decisão de voltar com a seção: pendente (sócios)**. **[site]** Método PILOTO em 6 etapas. **[site]**

## Restrições
- **LGPD**: coleta só com consentimento explícito; política de privacidade publicada antes de ativar o envio; controlador identificado (razão social/CNPJ — **pendente**). **[prompt]**
- **Sem backend próprio**: hospedagem estática no Netlify; formulário via Netlify Forms. **[prompt]**
- Sem serviço pago, sem dependência de produção. **[prompt]**
- Não inventar números, preços, depoimentos, texto jurídico. Os dados de mercado do site citam a fonte (TIC Empresas 2025, Cetic.br/NIC.br). **[site]**

## Critérios de aceite do lançamento
- [ ] 1 DOCTYPE, `lang="pt-BR"`, console sem erros (sem 404).
- [ ] Nenhum texto de "prévia" ou "ainda não informado" visível em contatos; item sem dado real fica oculto.
- [ ] CLARA de ponta a ponta em 1440 px e 390 px, com teclado e com reduced motion.
- [ ] Destino dos leads decidido e testado no Netlify (envio real + aviso por e-mail chegando).
- [ ] Política de privacidade completa (sem `[PREENCHER]`) e revisada por humano/jurídico.
- [ ] Domínio principal decidido; canonical, og:url, og:image absoluto, sitemap e redirecionamento www↔raiz configurados.
- [ ] Cabeçalhos de segurança e cache ativos (`netlify.toml`), 404 no mesmo visual.
