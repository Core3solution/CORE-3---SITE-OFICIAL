// Problemas B do celular (prancha design/referencias-mobile/02-problemas.html, quadro B): mede e fotografa.
//   CHECK=scripts/checks/prob-b-cel.mjs node design/rascunhos-r2/par.mjs prob-b 360,390,412x915
// Mede, em cada um dos 4 problemas: altura do trilho x altura do slide (sobra embaixo), slides visíveis (só 1),
// texto < 14 px (fora caixa alta de 12), alvos < 44 px, estouro lateral; deslize por toque 1→2→1 (sem rolar a página),
// aba 3, "Próximo" no fim do slide (troca e traz as abas para a tela) e prints DPR 2 da seção em cada problema.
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
  const med = () => p.eval(`(() => { const vw = document.documentElement.clientWidth, sec = document.getElementById('problemas'), tr = document.querySelector('[data-trilho="problem"]');
    if (!tr) return { erro: 'sem trilho' };
    const slides = [...tr.children].map(s => { const r = s.getBoundingClientRect(); return { l: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height) }; });
    const vis = slides.filter(s => s.l < vw - 1 && s.l + s.w > 1), i = [...document.querySelectorAll('.c3-pc-aba')].findIndex(b => b.getAttribute('aria-pressed') === 'true');
    const ativo = tr.children[i], trH = Math.round(tr.getBoundingClientRect().height);
    const pequenos = [...ativo.querySelectorAll('*')].filter(e => { if (![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) return false; const cs = getComputedStyle(e); if (e.closest('.c3-sr')) return false; const fs = parseFloat(cs.fontSize); return fs < 14 && !(fs >= 12 && cs.textTransform === 'uppercase'); }).map(e => e.textContent.trim().slice(0, 30) + ' ' + getComputedStyle(e).fontSize);
    const alvos = [...sec.querySelectorAll('.c3-pc button')].filter(b => { const r = b.getBoundingClientRect(); return r.width && r.left < vw && r.right > 0 && (r.height < 44 || r.width < 44); }).map(b => b.textContent.trim().slice(0, 20));
    return { vw, secH: Math.round(sec.offsetHeight), i, ind: document.querySelector('.c3-pc-ind span').textContent, trH, slideH: slides[i] && slides[i].h, sobra: trH - (slides[i] ? slides[i].h : 0), slidesVisiveis: vis.length,
      scrollLeft: Math.round(tr.scrollLeft), pequenos, alvos, estouro: document.documentElement.scrollWidth - vw,
      inert: [...tr.children].map(s => s.inert ? 1 : 0).join(''), proximo: document.querySelectorAll('.c3-pc-navb')[1].textContent.trim() }; })()`);
  const irPara = async () => { await p.eval(`window.scrollTo(0, document.querySelector('.c3-pc-abas').getBoundingClientRect().top + scrollY - 80)`); await sleep(500); };
  const out = { telas: [] };
  await irPara();
  out.inicio = await med();
  // deslize por toque no trilho: 1 -> 2 -> 1 (antes de qualquer print além da tela)
  const y = await p.eval(`Math.min(innerHeight - 60, document.querySelector('[data-trilho="problem"]').getBoundingClientRect().top + 140)`);
  const sy0 = await p.eval('scrollY');
  const swipe = async (x0, x1) => { const T = (type, x) => p.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    await T('touchStart', x0); for (let k = 1; k <= 12; k++) { await T('touchMove', x0 + (x1 - x0) * k / 12); await sleep(16); } await T('touchEnd'); };
  if (y > 64 && y < H) {
    await swipe(width * 0.85, width * 0.15); await sleep(1300); const m = await med();
    out.deslizeFrente = { ind: m.ind, scrollLeft: m.scrollLeft, slidesVisiveis: m.slidesVisiveis, sobra: m.sobra, paginaRolou: (await p.eval('scrollY')) !== sy0 };
    await swipe(width * 0.15, width * 0.85); await sleep(1300); const v = await med();
    out.deslizeVolta = { ind: v.ind, scrollLeft: v.scrollLeft, sobra: v.sobra };
  } else out.deslize = 'trilho fora da tela: ' + y;
  // aba 3
  await p.eval(`document.querySelectorAll('.c3-pc-aba')[2].click()`); await sleep(40); out.aba3_40ms = (await med()).scrollLeft;
  await sleep(900); { const m = await med(); out.aba3 = { ind: m.ind, scrollLeft: m.scrollLeft, sobra: m.sobra, inert: m.inert }; }
  // "Próximo" no fim do slide: troca para o 4 e as abas voltam para a tela
  await p.eval(`(() => { const b = document.querySelectorAll('.c3-pc-navb')[1]; window.scrollTo(0, b.getBoundingClientRect().top + scrollY - innerHeight + 120); })()`); await sleep(400);
  await p.eval(`document.querySelectorAll('.c3-pc-navb')[1].click()`); await sleep(1200);
  { const m = await med(); out.proximo = { ind: m.ind, abasNoTopo: await p.eval(`Math.round(document.querySelector('.c3-pc-abas').getBoundingClientRect().top)`), sobra: m.sobra }; }
  // cada problema: medida e print da seção inteira
  for (let i = 0; i < 4; i++) {
    await irPara(); await p.eval(`document.querySelectorAll('.c3-pc-aba')[${i}].click()`); await sleep(1100);
    const m = await med(); out.telas.push({ i: i + 1, secH: m.secH, telas: +(m.secH / 844).toFixed(2), trH: m.trH, slideH: m.slideH, sobra: m.sobra, slidesVisiveis: m.slidesVisiveis, pequenos: m.pequenos, alvos: m.alvos, estouro: m.estouro, proximo: m.proximo });
  }
  // prints por último (o print além da tela redimensiona a janela)
  for (let i = 0; i < 4; i++) {
    await irPara(); await p.eval(`document.querySelectorAll('.c3-pc-aba')[${i}].click()`); await sleep(1100);
    const r = await p.eval(`(() => { const h = document.getElementById('problemas').getBoundingClientRect(); return { x: 0, y: h.top + scrollY, width: document.documentElement.clientWidth, height: h.height }; })()`);
    await p.eval(`document.querySelector('header').style.visibility='hidden'`); /* o cabeçalho fixo cobriria o título no print */
    const s = await p.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...r, scale: 1 } }); writeFileSync(join(dir, `problemas-${i + 1}.png`), Buffer.from(s.data, 'base64'));
    await p.eval(`document.querySelector('header').style.visibility=''`);
  }
  return out;
};
