// Segmentos B do celular (prancha design/referencias-mobile/05-segmentos.html, quadro B): mede e fotografa.
//   CHECK=scripts/checks/seg-b-cel.mjs node design/rascunhos-r2/par.mjs seg-b 360,390,412x915
// Mede, em cada segmento e em cada uma das 3 telas: abas inteiras na tela (nenhuma cortada), uma tela visível
// (nenhuma vizinha cortada), sobra embaixo da tela da vez, texto < 14 px (fora caixa alta de 12), alvos < 44 px,
// estouro lateral, contador e setas; deslize por toque 1→2→1 (sem rolar a página), seta "próxima",
// troca de segmento volta à tela 1; prints DPR 2 da seção (tela 1 de cada segmento e a tela 2 de Imobiliárias).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export default async (p, { width, sleep }) => {
  if (width >= 820) return null;
  const lbl = process.argv.find(a => /\//.test(a) && !/[\\:]/.test(a)) || String(width);
  const dir = join(tmpdir(), 'core3-medicoes', lbl);
  const H = await p.eval('innerHeight');
  await p.send('Emulation.setDeviceMetricsOverride', { width, height: H, deviceScaleFactor: 2, mobile: true });
  await p.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  const med = () => p.eval(`(() => { const vw = document.documentElement.clientWidth, sec = document.getElementById('segmentos');
    const seg = [...sec.querySelectorAll('.c3-sg-tab')].findIndex(b => b.getAttribute('aria-selected') === 'true'), tr = sec.querySelector('[data-trilho="sgT' + seg + '"]'), dia = tr.parentElement;
    const slides = [...tr.children].map(s => { const r = s.getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(r.right), h: Math.round(r.height) }; });
    const vis = slides.filter(s => s.l < vw - 1 && s.r > 1), cortadas = vis.filter(s => s.l < -1 || s.r > vw + 1).length;
    const i = Math.round(tr.scrollLeft / (slides[1].l - slides[0].l || 1)), trH = Math.round(tr.getBoundingClientRect().height);
    const abas = [...sec.querySelectorAll('.c3-sg-tab')].map(b => { const r = b.getBoundingClientRect(); return { t: b.textContent.trim(), l: Math.round(r.left), r: Math.round(r.right), h: Math.round(r.height) }; });
    const visivel = e => { for (let a = e; a && a !== document.body; a = a.parentElement) { const c = getComputedStyle(a); if (c.display === 'none' || c.visibility === 'hidden') return false; } return true; };
    const pequenos = [...sec.querySelectorAll('*')].filter(e => { if (![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) return false; if (e.closest('.c3-sr') || !visivel(e)) return false; const r = e.getBoundingClientRect(); if (r.right < 1 || r.left > vw - 1) return false; const cs = getComputedStyle(e), fs = parseFloat(cs.fontSize); return fs < 14 && !(fs >= 12 && cs.textTransform === 'uppercase'); }).map(e => e.textContent.trim().slice(0, 30) + ' ' + getComputedStyle(e).fontSize);
    const alvos = [...sec.querySelectorAll('button')].filter(b => { if (!visivel(b)) return false; const r = b.getBoundingClientRect(); return r.width && r.right > 0 && r.left < vw && (r.height < 44 || r.width < 44); }).map(b => (b.textContent.trim() || b.getAttribute('aria-label') || '?').slice(0, 24));
    const setas = [...dia.querySelectorAll('.c3-sgm-seta')], nome = b => b.getAttribute('aria-label') || '?';
    return { seg, i, cont: (dia.querySelector('.c3-sgm-cont') || {}).textContent, secH: Math.round(sec.offsetHeight), trH, slideH: slides[i] && slides[i].h, sobra: trH - (slides[i] ? slides[i].h : 0),
      slidesVisiveis: vis.length, cortadas, abasFora: abas.filter(a => a.l < 19 || a.r > vw - 19).map(a => a.t), abaMinH: Math.min(...abas.map(a => a.h)),
      setas: setas.map(b => (b.disabled ? 'off:' : '') + nome(b)).join(' | '), scrollLeft: Math.round(tr.scrollLeft), pequenos, alvos, estouro: document.documentElement.scrollWidth - vw }; })()`);
  const irPara = async () => { await p.eval(`(() => { const h = document.documentElement; h.style.scrollBehavior = 'auto'; window.scrollTo(0, document.querySelector('#seg-painel').getBoundingClientRect().top + scrollY - 80); h.style.scrollBehavior = ''; })()`); await sleep(500); };
  const segmento = async k => { await p.eval(`document.querySelectorAll('#segmentos .c3-sg-tab')[${k}].click()`); await sleep(900); };
  const tela = async (k, j) => { await p.eval(`(() => { const t = document.querySelector('[data-trilho="sgT${k}"]'); t.style.scrollBehavior = 'auto'; t.scrollLeft = t.children[${j}].offsetLeft; t.style.scrollBehavior = ''; })()`); await sleep(900); };
  const out = { estados: [] };
  await irPara();
  out.inicio = await med();
  // deslize por toque no trilho de Clínicas: 1 -> 2 -> 1
  const y = await p.eval(`(() => { const t = document.querySelector('[data-trilho="sgT0"]').getBoundingClientRect(); return Math.round(Math.min(innerHeight - 40, t.top + 60)); })()`);
  if (y < 80) { await p.eval(`window.scrollBy(0, ${y - 300})`); await sleep(400); }
  const y2 = await p.eval(`(() => { const t = document.querySelector('[data-trilho="sgT0"]').getBoundingClientRect(); return Math.round(Math.min(innerHeight - 40, t.top + 60)); })()`);
  const sy0 = await p.eval('scrollY');
  const swipe = async (x0, x1) => { const T = (type, x) => p.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: y2 }] });
    await T('touchStart', x0); for (let k = 1; k <= 12; k++) { await T('touchMove', x0 + (x1 - x0) * k / 12); await sleep(16); } await T('touchEnd'); };
  if (y2 > 64 && y2 < H) {
    await swipe(width * 0.85, width * 0.15); await sleep(1300); const m = await med();
    out.deslizeFrente = { cont: m.cont, cortadas: m.cortadas, paginaRolou: (await p.eval('scrollY')) !== sy0 };
    await swipe(width * 0.15, width * 0.85); await sleep(1300); out.deslizeVolta = { cont: (await med()).cont };
  } else out.deslize = 'trilho fora da tela: ' + y2;
  // seta "próxima" e troca de segmento (volta à tela 1)
  await irPara(); await p.eval(`document.querySelectorAll('[data-trilho="sgT0"] ~ * .c3-sgm-seta, #segmentos .c3-sg-dia[data-on="sim"] .c3-sgm-seta')[1].click()`); await sleep(1000);
  { const m = await med(); out.setaProxima = { cont: m.cont, setas: m.setas, sobra: m.sobra }; }
  await segmento(1); await segmento(0); out.voltaTela1 = (await med()).cont;
  // cada segmento, cada tela
  for (let k = 0; k < 4; k++) {
    await irPara(); await segmento(k);
    for (let j = 0; j < 3; j++) { await tela(k, j); const m = await med(); out.estados.push({ seg: k + 1, tela: j + 1, cont: m.cont, secH: m.secH, telas: +(m.secH / 844).toFixed(2), slideH: m.slideH, sobra: m.sobra, slidesVisiveis: m.slidesVisiveis, cortadas: m.cortadas, abasFora: m.abasFora, abaMinH: m.abaMinH, setas: m.setas, pequenos: m.pequenos, alvos: m.alvos, estouro: m.estouro }); }
    await tela(k, 0);
  }
  const E = out.estados;
  out.resumo = { alturaPorSegmento: [0, 1, 2, 3].map(k => E.filter(e => e.seg === k + 1).map(e => e.secH).join('/')), sobraMax: Math.max(...E.map(e => Math.abs(e.sobra))), umaVisivel: E.every(e => e.slidesVisiveis === 1 && !e.cortadas),
    abasFora: [...new Set(E.flatMap(e => e.abasFora))], abaMinH: Math.min(...E.map(e => e.abaMinH)), pequenos: [...new Set(E.flatMap(e => e.pequenos))], alvos: [...new Set(E.flatMap(e => e.alvos))], estouro: Math.max(...E.map(e => e.estouro)) };
  // prints por último
  for (const [k, j] of [[0, 0], [1, 0], [1, 1], [2, 0], [3, 0], [0, 2]]) {
    await irPara(); await segmento(k); await tela(k, j);
    const r = await p.eval(`(() => { const h = document.getElementById('segmentos').getBoundingClientRect(); return { x: 0, y: h.top + scrollY, width: document.documentElement.clientWidth, height: h.height }; })()`);
    await p.eval(`document.querySelector('header').style.visibility='hidden'`);
    const s = await p.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...r, scale: 1 } }); writeFileSync(join(dir, `segmentos-${k + 1}-${j + 1}.png`), Buffer.from(s.data, 'base64'));
    await p.eval(`document.querySelector('header').style.visibility=''`);
  }
  return out;
};
