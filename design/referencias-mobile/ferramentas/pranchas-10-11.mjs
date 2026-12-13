// Prints das pranchas 10 (demos de Soluções) e 11 (fundo de Soluções). Só referência: nada do site muda.
// As opções são injetadas na Home real a 390 px (mesmo texto, mesmo CSS de base) e fotografadas com DPR 2.
//   CHECK=design/referencias-mobile/ferramentas/pranchas-10-11.mjs node design/rascunhos-r2/par.mjs pranchas 390
// Saída: design/referencias-mobile/prints/10-demos-*.webp e 11-solucoes-*.webp
// Retrato de 13/12, antes da implementação da 10-A: rodar contra o commit 2fd283b (SITE=<site antigo>).
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const DEMOS = [['institucional', 'vertice-contabilidade'], ['servicos', 'norte-climatizacao'], ['catalogo', 'trama-moda'], ['cardapio', 'grao-cafe']];
const SELO = 'Exemplo ilustrativo';

/* demo "de cartão": sem hambúrguer, título menor, nenhum texto abaixo de 12 px */
const CSS_DEMO = `.menu{display:none!important}h1{font-size:24px!important;line-height:1.15!important;margin:10px 0 12px!important}
  .lead,.hero p,.head p{font-size:14px!important;line-height:1.5!important}.wrap{padding-left:16px!important;padding-right:16px!important}
  .chips{margin-left:0!important;margin-right:0!important}.hero{padding-top:18px!important}.btn{height:44px!important;font-size:14px!important}`;

/* molduras das demos (prancha 10) */
const CSS_10 = `
  .m-a{width:286px;margin:18px auto 0;padding:0 8px 8px;box-sizing:border-box;border-radius:34px;background:#0B0F12;box-shadow:0 18px 40px -18px rgba(3,7,12,.55),0 0 0 1px #2B333B}
  .m-a-barra{height:38px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#B4BAC1}
  .m-a-barra i{width:8px;height:8px;border-radius:50%;background:#3A444D}
  .m-a img{display:block;width:270px;height:500px;border-radius:26px}
  .m-b{position:relative;display:block;width:100%;height:440px;overflow:hidden;padding:0;border:1px solid #D5DADF;border-radius:16px;background:#fff;box-shadow:0 10px 28px -18px rgba(3,7,12,.45)}
  .m-b img{display:block;width:100%;height:auto}
  .m-b i{position:absolute;left:0;right:0;bottom:0;height:130px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.9) 60%,#fff)}
  .m-b span{position:absolute;z-index:1;left:50%;bottom:16px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;min-height:44px;padding:0 20px;white-space:nowrap;border-radius:999px;background:#03070C;color:#fff;font:600 15px/1 Inter,sans-serif}
  .v-b{width:390px;height:844px;display:flex;flex-direction:column;background:#fff}
  .v-b header{flex:none;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 20px;background:#0B0F12;color:#B4BAC1;font:600 12px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase}
  .v-b header b{width:44px;height:44px;display:flex;align-items:center;justify-content:center;font:400 22px/1 Inter,sans-serif;color:#fff}
  .v-b div{flex:1;overflow:hidden}.v-b img{display:block;width:390px}`;

/* prancha 11: A = grafite em blocos; B = claro em blocos tingidos */
const CSS_11 = `
  #solucoes .tela{overflow:hidden;border-radius:16px;background:#fff;border:1px solid #D5DADF}
  #solucoes .tela b{display:flex;align-items:center;gap:8px;height:34px;padding:0 14px;border-bottom:1px solid #E1E4E7;font:600 12px/1 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#4B5563;background:#F4F5F6}
  #solucoes .tela b::before{content:"";width:8px;height:8px;border-radius:50%;background:#C9CFD5;box-shadow:14px 0 #C9CFD5;margin-right:14px}
  #solucoes .tela div{height:320px;overflow:hidden}#solucoes .tela img{display:block;width:100%;height:auto}
  #solucoes .c3-sm-recorte{-webkit-mask-image:none!important;mask-image:none!important}

  #solucoes.opA,#solucoes.opA [data-hs-pin]{background:#101418!important;color:#F1F3F5!important}
  #solucoes.opA h2{color:#fff!important}#solucoes.opA .c3-rotulo-secao{color:#22D3EE!important}
  .opA .c3-sm{margin:28px 8px 0!important;display:flex;flex-direction:column;gap:16px;color:#F1F3F5}
  .opA .c3-sm-bloco{padding:24px 11px 16px!important;border:1px solid rgba(255,255,255,.13)!important;border-radius:20px;background:#1B2127}
  .opA .c3-sm-cap{color:#C7CDD3}.opA .c3-sm-cap b{font-size:24px;color:#22D3EE}
  .opA .c3-sm-h3,.opA .c3-sm-ver,.opA .c3-sm-et,.opA .c3-sm-passos b{color:#fff!important}
  .opA .c3-sm-ver{border-top:1px solid rgba(255,255,255,.12)}.opA .c3-sm-ver svg{color:#9AA2AA}
  .opA .c3-sm-txt,.opA .c3-sm-leg,.opA .c3-sm-nota,.opA .c3-sm-passos div span,.opA .c3-sm-selo,.opA .c3-sm-checks li{color:#C7CDD3!important}
  .opA .c3-sm-leg strong{color:#fff}.opA .c3-sm-link{color:#67E8F9!important}
  .opA .c3-sm-chip{background:transparent;border-color:rgba(255,255,255,.22);color:#D7DCE0}
  .opA .c3-sm-chip[aria-pressed="true"],.opA .c3-sm-chip[aria-selected="true"]{background:#22D3EE;border-color:#22D3EE;color:#02131A}
  .opA .c3-sm-et::after{background:rgba(255,255,255,.14)}.opA .c3-sm-no{border-color:#22D3EE;color:#22D3EE}.opA .c3-sm-fim{background:#22D3EE;color:#02131A}
  .opA .c3-sm-busca{background:#fff;border:0;border-radius:18px 18px 0 0;padding:14px 16px;color:#374151;border-bottom:1px solid #E1E4E7}
  .opA .c3-sm-ad{margin:0;padding:12px 16px 14px;background:#fff;border-radius:0 0 18px 18px;color:#03070C}
  .opA .c3-sm-conv{padding:14px 12px;border-radius:18px;background:#fff;color:#03070C}
  .opA .c3-sm-opo{margin:0!important;padding:16px;border:1px solid #22D3EE;border-radius:16px;background:#0E2A31;color:#fff}
  .opA .c3-sm-opo .c3-sm-cap,.opA .c3-sm-opo-l{color:#A5F3FC}.opA .c3-sm-tag{color:#fff;border-color:rgba(255,255,255,.3)}
  .opA .c3-sm-passos li,.opA .c3-sm-passos li:first-child{border-color:rgba(255,255,255,.12)}
  .opA .c3-sm-ok{border-color:#67E8F9}.opA .c3-sm-ok svg{stroke:#67E8F9}
  .opA .c3-sm-sim{background:transparent;border-color:rgba(255,255,255,.55);color:#fff}
  .opA .c3-sm-painel{margin:16px 0 0!important;padding:16px 14px 8px;border:1px solid rgba(255,255,255,.2);border-radius:16px}

  #solucoes.opB .c3-sm{margin:28px 0 0!important;display:flex;flex-direction:column;gap:20px}
  .opB .c3-sm-bloco{padding:28px var(--cel-m) 20px!important;border:0!important;border-top:5px solid #03070C!important;background:#E6F5F9}
  .opB .c3-sm-bloco:nth-child(even){background:#ECEEF1}
  .opB .c3-sm-cap b{font-size:24px}
  .opB .c3-sm-ver{border-top:1px solid rgba(3,7,12,.14)}
  .opB .c3-sm-chip{border-color:#C4CCD3}
  .opB .c3-sm-conv,.opB .c3-sm-ad,.opB .c3-sm-busca{background:#fff}
  .opB .c3-sm-conv{padding:14px 12px;border:1px solid #D5DADF;border-radius:18px}
  .opB .c3-sm-busca{border-radius:18px 18px 0 0;border-bottom:1px solid #E1E4E7;padding:14px 16px}
  .opB .c3-sm-ad{margin:0;padding:12px 16px 14px;border:1px solid #D5DADF;border-top:0;border-radius:0 0 18px 18px}
  .opB .c3-sm-opo{margin:0!important;padding:16px;border:1px solid #0E7490;border-radius:16px;background:#fff}
  .opB .c3-sm-bloco:nth-child(odd) .c3-sm-cli{background:#EEF1F3}
  .opB .c3-sm-passos li,.opB .c3-sm-passos li:first-child{border-color:rgba(3,7,12,.14)}
  .opB .c3-sm-painel{margin:16px 0 0!important;border-radius:16px;padding:16px 14px 8px}`;

export default async (p, { width, sleep }) => {
  if (width !== 390) return 'rodar só a 390';
  const DIR = resolve('design/referencias-mobile/prints');
  const metricas = (w, h, dpr) => p.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile: true });
  const foto = async (clip, format = 'webp') => (await p.send('Page.captureScreenshot', { format, ...(format === 'png' ? {} : { quality: 82 }), captureBeyondViewport: true, clip: { ...clip, scale: 1 } })).data;
  const url = await p.eval('location.href');

  /* 1. demos de cartão: A (270x500), B (350x440), tela cheia (390 x página inteira) */
  const img = {}, demos = {};
  for (const [tipo, arq] of DEMOS) {
    for (const [v, w, h, semBarraFixa] of [['a', 270, 500, false], ['b', 350, 440, true], ['f', 390, 844, true]]) {
      await metricas(w, h, 2);
      await p.send('Page.navigate', { url: pathToFileURL(resolve('design/demos', arq + '.html')).href }); await sleep(900);
      const m = await p.eval(`(async () => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(CSS_DEMO)} + ${JSON.stringify(semBarraFixa ? '.cart,.mbar{display:none!important}' : '')}; document.head.appendChild(s);
        await document.fonts.ready; let subiu = 0, menor = 99;
        for (const e of document.body.querySelectorAll('*')) { if (![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) continue; let fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 12) { e.style.fontSize = '12px'; subiu++; fs = 12; } menor = Math.min(menor, fs); }
        return { subiu, menor, h1: parseFloat(getComputedStyle(document.querySelector('h1')).fontSize), alto: document.documentElement.scrollHeight }; })()`);
      await sleep(300);
      img[tipo + v] = 'data:image/png;base64,' + await foto({ x: 0, y: 0, width: w, height: v === 'f' ? Math.min(m.alto, 2400) : h }, 'png');
      if (v === 'a') demos[tipo] = m;
    }
  }

  /* 2. a Home: emendas com as vizinhas, blocos fechados, blocos abertos (um por tipo de site) */
  await metricas(390, 844, 2);
  await p.send('Page.navigate', { url }); await sleep(3500);
  const H = await p.eval('document.documentElement.scrollHeight');
  for (let y = 0; y < H; y += 600) { await p.eval(`window.scrollTo(0, ${y})`); await sleep(60); }
  await p.eval(`document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('header').style.visibility = 'hidden'; window.scrollTo(0, document.getElementById('solucoes').offsetTop - 200)`); await sleep(1500);
  const faixa = async (sel, deBaixo, alt) => { const r = await p.eval(`(() => { const e = document.querySelector('${sel}').getBoundingClientRect(); return { t: e.top + scrollY, b: e.bottom + scrollY }; })()`); return 'data:image/png;base64,' + await foto({ x: 0, y: deBaixo ? r.b - alt : r.t, width: 390, height: alt }, 'png'); };
  const antes = await faixa('#problemas', true, 140), depois = await faixa('#operacao', false, 190);
  const fechada = await p.eval(`document.getElementById('solucoes').outerHTML`);
  await p.eval(`document.querySelectorAll('#solucoes .c3-sm-ver').forEach(b => b.click())`); await sleep(4000);
  const blocos = [];
  for (let i = 0; i < 4; i++) { await p.eval(`document.querySelectorAll('#solm-0 .c3-sm-chip')[${i}].click()`); await sleep(700); blocos.push(await p.eval(`document.getElementById('solm-0').outerHTML`)); }
  await p.eval(`document.querySelectorAll('#solm-0 .c3-sm-chip')[0].click()`); await sleep(700);
  const ads = await p.eval(`document.getElementById('solm-1').outerHTML`);
  const aberta = await p.eval(`document.getElementById('solucoes').outerHTML`);

  /* 3. palco fora do runtime do site, para nada re-renderizar por cima */
  await p.eval(`(() => { document.body.innerHTML = '<div id="palco" style="width:390px;overflow:hidden"></div>'; const s = document.createElement('style'); s.textContent = ${JSON.stringify(CSS_10 + CSS_11)}; document.head.appendChild(s); window.scrollTo(0, 0);
    window.IMG = {}; })()`);
  for (const [k, v] of Object.entries({ ...img, antes, depois })) await p.eval(`window.IMG[${JSON.stringify(k)}] = ${JSON.stringify(v)}`);
  const quadro = async (nome, html, ajuste = '') => {
    await p.eval(`(async () => { const P = document.getElementById('palco'); P.innerHTML = ${JSON.stringify(html)}; ${ajuste}
      for (const e of P.querySelectorAll('[style]')) { if (e.style.opacity === '0') e.style.opacity = ''; if (e.hasAttribute('data-rv')) e.style.transform = ''; }
      const is = [...P.querySelectorAll('img')]; is.forEach(i => i.loading = 'eager'); await Promise.all(is.map(i => i.decode().catch(() => 0))); })()`);
    await sleep(600);
    const h = await p.eval(`Math.ceil(document.getElementById('palco').getBoundingClientRect().height)`);
    writeFileSync(resolve(DIR, nome + '.webp'), Buffer.from(await foto({ x: 0, y: 0, width: 390, height: h }), 'base64'));
    return h;
  };
  const so = bloco => `<section id="solucoes" style="position:relative;background:#fff;color:#03070C"><div class="c3-sm" style="margin-top:0;margin-bottom:0">${bloco}</div></section>`;
  const tirar = sel => `P.querySelectorAll('${sel}').forEach(e => e.remove());`;
  const molduraA = k => `{ const r = P.querySelector('.c3-sm-rec-site,.c3-sm-rec-ads'); r.previousElementSibling.remove(); r.outerHTML = '<div class="m-a"><div class="m-a-barra"><i></i>${SELO}</div><img alt="" src="' + IMG['${k}a'] + '"></div>'; }`;
  const molduraB = k => `{ const r = P.querySelector('.c3-sm-rec-site,.c3-sm-rec-ads'); r.outerHTML = '<div class="m-b" role="button"><img alt="" src="' + IMG['${k}b'] + '"><i></i><span>Toque para ver completo</span></div>'; }`;
  const alturas = {};
  /* prancha 10 */
  alturas['hoje-vertice'] = await quadro('10-demos-hoje-vertice', so(blocos[0]));
  const nomes = ['vertice', 'norte', 'trama', 'grao'];
  for (const [op, mold] of [['A', molduraA], ['B', molduraB]]) {
    for (let i = 0; i < 4; i++) {
      const anuncio = i === 1, k = DEMOS[i][0];
      /* Norte aparece em Anúncios (etapas 1 e 2); os outros três, no bloco de Sites */
      alturas[op + '-' + nomes[i]] = await quadro(`10-demos-${op}-${i + 1}-${nomes[i]}`, so(anuncio ? ads : blocos[i]),
        (anuncio ? `P.querySelectorAll('.c3-sm-jor>li').forEach((li, j) => { if (j > 1) li.remove(); }); ${tirar('.c3-sm-nota,.c3-sm-link')}` : '') + mold(k));
    }
  }
  alturas['B-aberto'] = await quadro('10-demos-B-5-aberto', `<div class="v-b"><header>${SELO}<b>×</b></header><div><img alt=""></div></div>`, `P.querySelector('img').src = IMG.institucionalf;`);

  /* prancha 11 */
  const telas = `P.querySelectorAll('.c3-sm-rec-site,.c3-sm-rec-ads').forEach(r => { const k = r.classList.contains('c3-sm-rec-ads') ? 'servicos' : 'institucional'; if (r.previousElementSibling.classList.contains('c3-sm-selo')) r.previousElementSibling.remove(); r.outerHTML = '<div class="tela"><b>${SELO}</b><div><img alt="" src="' + IMG[k + 'b'] + '"></div></div>'; });`;
  const emendas = sec => `<img alt="" style="display:block;width:390px" data-f="antes">${sec}<img alt="" style="display:block;width:390px" data-f="depois">`;
  const faixas = `P.querySelectorAll('[data-f]').forEach(i => i.src = IMG[i.dataset.f]);`;
  alturas['11-hoje'] = await quadro('11-solucoes-hoje', emendas(fechada), faixas);
  for (const op of ['A', 'B']) {
    const classe = `P.querySelector('#solucoes').classList.add('op${op}');`;
    alturas['11-' + op + '-fechada'] = await quadro(`11-solucoes-${op}-1-fechada`, emendas(fechada), faixas + classe);
    alturas['11-' + op + '-aberta'] = await quadro(`11-solucoes-${op}-2-aberta`, emendas(aberta), faixas + classe + telas);
  }
  return { demos: Object.fromEntries(Object.entries(demos).map(([k, m]) => [k, `h1 ${m.h1}px, menor ${m.menor}px, ${m.subiu} subiram`])), alturas };
};
