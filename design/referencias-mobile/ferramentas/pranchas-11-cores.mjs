// Prints das paletas da opção 11-B ("melhorar as cores"): só referência, o site não muda.
//   CHECK=design/referencias-mobile/ferramentas/pranchas-11-cores.mjs node design/rascunhos-r2/par.mjs cores 390
// Saída: design/referencias-mobile/prints/11-cores-B<n>-{1-fechada,2-aberta}.webp
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

/* estrutura comum: a da 11-B (blocos de ponta a ponta, respiro de 20 px, demos claras com borda) */
const BASE = `
  #solucoes .c3-sm{margin:28px 0 0!important;display:flex;flex-direction:column;gap:20px}
  #solucoes .c3-sm-bloco{position:relative;padding:30px var(--cel-m) 20px!important;border:0!important}
  #solucoes .c3-sm-ver{border-top:1px solid rgba(3,7,12,.12)}
  #solucoes .c3-sm-chip:not([aria-pressed="true"]):not([aria-selected="true"]){border-color:#C4CCD3}
  #solucoes .c3-sm-conv,#solucoes .c3-sm-busca,#solucoes .c3-sm-ad{background:#fff}
  #solucoes .c3-sm-conv{padding:14px 12px;border:1px solid #D5DADF;border-radius:18px}
  #solucoes .c3-sm-busca{border-radius:18px 18px 0 0;border-bottom:1px solid #E1E4E7;padding:14px 16px}
  #solucoes .c3-sm-ad{margin:0;padding:12px 16px 14px;border:1px solid #D5DADF;border-top:0;border-radius:0 0 18px 18px}
  #solucoes .c3-sm-opo{margin:0!important;padding:16px;border:1px solid #0E7490;border-radius:16px;background:#fff}
  #solucoes .c3-sm-passos li,#solucoes .c3-sm-passos li:first-child{border-color:rgba(3,7,12,.12)}
  #solucoes .c3-sm-painel{margin:16px 0 0!important;border-radius:16px;padding:16px 14px 8px}
  #solucoes .c3-sm-bloco::before{content:"";position:absolute;left:0;right:0;top:0;height:6px}`;

const PALETAS = {
  /* B1: só o ciano da marca, degradê suave e número em etiqueta escura */
  B1: `
  #solucoes .c3-sm-bloco{background:linear-gradient(180deg,#D9F5FB 0,#F0FBFE 240px,#F6FDFF 100%)}
  #solucoes .c3-sm-bloco::before{background:linear-gradient(90deg,#A5F3FC,#22D3EE 50%,#0EA5E9)}
  #solucoes .c3-sm-cap b{background:#03070C;color:#67E8F9;border-radius:10px;padding:7px 10px;font-size:18px;line-height:1}`,
  /* B2: cabeçalho escuro em cada bloco (conversa com as seções vizinhas), corpo claro */
  B2: `
  #solucoes .c3-sm-bloco{padding-top:0!important;background:#EEF8FB}
  #solucoes .c3-sm-bloco::before{display:none}
  #solucoes .c3-sm-bloco>.c3-sm-cap:first-child{margin:0 calc(-1 * var(--cel-m));padding:24px var(--cel-m) 12px;background:#07151D;color:#A5F3FC}
  #solucoes .c3-sm-bloco>.c3-sm-cap:first-child b{color:#22D3EE;font-size:24px}
  #solucoes .c3-sm-h3{margin:0 calc(-1 * var(--cel-m));padding:0 var(--cel-m) 24px;background:#07151D;color:#fff;border-bottom:4px solid #22D3EE}
  #solucoes .c3-sm-ver{border-top:0;margin-top:8px}`,
  /* B3: uma cor fria por serviço. Azul, verde e violeta não existem na identidade atual */
  B3: `
  #solucoes .c3-sm-bloco:nth-child(1){--ac:#0E7490;background:#E0F6FB}
  #solucoes .c3-sm-bloco:nth-child(2){--ac:#1D4ED8;background:#E8F0FF}
  #solucoes .c3-sm-bloco:nth-child(3){--ac:#047857;background:#E4F6EE}
  #solucoes .c3-sm-bloco:nth-child(4){--ac:#6D28D9;background:#F1ECFF}
  #solucoes .c3-sm-bloco::before{background:var(--ac)}
  #solucoes .c3-sm-cap b{background:var(--ac);color:#fff;border-radius:10px;padding:7px 10px;font-size:18px;line-height:1}
  #solucoes .c3-sm-link{color:var(--ac)!important}
  #solucoes .c3-sm-no{border-color:var(--ac);color:var(--ac)}#solucoes .c3-sm-fim{background:var(--ac);color:#fff}
  #solucoes .c3-sm-checks svg{stroke:var(--ac)}`
};

export default async (p, { width, sleep }) => {
  if (width !== 390) return 'rodar só a 390';
  const DIR = resolve('design/referencias-mobile/prints');
  await p.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  const foto = async (clip, format = 'webp') => (await p.send('Page.captureScreenshot', { format, ...(format === 'png' ? {} : { quality: 82 }), captureBeyondViewport: true, clip: { ...clip, scale: 1 } })).data;
  const H = await p.eval('document.documentElement.scrollHeight');
  for (let y = 0; y < H; y += 600) { await p.eval(`window.scrollTo(0, ${y})`); await sleep(60); }
  await p.eval(`document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('header').style.visibility = 'hidden'; window.scrollTo(0, document.getElementById('solucoes').offsetTop - 200)`); await sleep(1500);
  const faixa = async (sel, deBaixo, alt) => { const r = await p.eval(`(() => { const e = document.querySelector('${sel}').getBoundingClientRect(); return { t: e.top + scrollY, b: e.bottom + scrollY }; })()`); return 'data:image/png;base64,' + await foto({ x: 0, y: deBaixo ? r.b - alt : r.t, width: 390, height: alt }, 'png'); };
  const antes = await faixa('#problemas', true, 140), depois = await faixa('#operacao', false, 190);
  const fechada = await p.eval(`document.getElementById('solucoes').outerHTML`);
  await p.eval(`document.querySelectorAll('#solucoes .c3-sm-ver').forEach(b => b.click())`); await sleep(4500);
  const aberta = await p.eval(`document.getElementById('solucoes').outerHTML`);
  await p.eval(`(() => { document.body.innerHTML = '<div id="palco" style="width:390px;overflow:hidden"></div>'; window.scrollTo(0, 0); const s = document.createElement('style'); s.id = 'paleta'; document.head.appendChild(s); })()`);
  const quadro = async (nome, sec) => {
    const emenda = src => `<img alt="" style="display:block;width:390px" src="${src}">`;
    await p.eval(`(async () => { const P = document.getElementById('palco'); P.innerHTML = ${JSON.stringify(emenda(antes) + sec + emenda(depois))};
      for (const e of P.querySelectorAll('[style]')) { if (e.style.opacity === '0') e.style.opacity = ''; if (e.hasAttribute('data-rv')) e.style.transform = ''; }
      const is = [...P.querySelectorAll('img')]; is.forEach(i => i.loading = 'eager'); await Promise.all(is.map(i => i.decode().catch(() => 0))); })()`);
    await sleep(700);
    const h = await p.eval(`Math.ceil(document.getElementById('palco').getBoundingClientRect().height)`);
    writeFileSync(resolve(DIR, nome + '.webp'), Buffer.from(await foto({ x: 0, y: 0, width: 390, height: h }), 'base64'));
    return h;
  };
  const alturas = {};
  for (const [nome, css] of Object.entries(PALETAS)) {
    await p.eval(`document.getElementById('paleta').textContent = ${JSON.stringify(BASE + css)}`);
    alturas[nome] = [await quadro(`11-cores-${nome}-1-fechada`, fechada), await quadro(`11-cores-${nome}-2-aberta`, aberta)];
  }
  return { alturas };
};
