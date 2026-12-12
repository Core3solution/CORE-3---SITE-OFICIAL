// Hero B do celular (prancha design/referencias-mobile/01-hero.html, quadro B): mede e fotografa.
//   CHECK=scripts/checks/hero-b-cel.mjs node design/rascunhos-r2/par.mjs hero-b 390,360,412x915
//   REDUCE=1 CHECK=... (movimento reduzido: a aba tocada troca o passo sem rolagem suave)
// Mede: altura do hero, slide x largura da tela, se o slide seguinte aparece (não pode), alvos < 44 px, texto < 14 px,
// aba tocada, deslize com gesto de toque (Input.synthesizeScrollGesture) e prints DPR 2 de cada passo.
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
  await p.eval('window.scrollTo(0,0)'); await sleep(700);
  const med = () => p.eval(`(() => { const vw = document.documentElement.clientWidth, hero = document.getElementById('inicio'), tr = document.querySelector('[data-hb-trilho]');
    if (!tr) return { erro: 'sem trilho' };
    const trR = tr.getBoundingClientRect(), slides = [...tr.children].map(s => { const r = s.getBoundingClientRect(); return { l: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height) }; });
    const vis = slides.filter(s => s.l < vw && s.l + s.w > 0);
    const abas = [...document.querySelectorAll('.c3-hb-aba')].map(b => { const r = b.getBoundingClientRect(); return { t: b.textContent, w: Math.round(r.width), h: Math.round(r.height), cur: b.getAttribute('aria-current') }; });
    const pequenos = [...hero.querySelectorAll('*')].filter(e => { if (!e.childNodes.length || ![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) return false; const r = e.getBoundingClientRect(); if (!r.width || r.right <= 0 || r.left >= vw) return false; const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || e.closest('.c3-sr')) return false; const fs = parseFloat(cs.fontSize); return fs < 14 && !(fs >= 12 && cs.textTransform === 'uppercase'); }).map(e => e.textContent.trim().slice(0, 30) + ' ' + getComputedStyle(e).fontSize);
    const cta = [...hero.querySelectorAll('.c3-h-btns > *')].map(b => Math.round(b.getBoundingClientRect().height));
    return { vw, heroH: Math.round(hero.offsetHeight), telas: +(hero.offsetHeight / 844).toFixed(2), trilhoTop: Math.round(trR.top + scrollY), slides, slidesVisiveis: vis.length, sobraDireita: vis.length ? vw - (vis[0].l + vis[0].w) : null,
      abas, ind: document.querySelector('.c3-hb-ind span').textContent, pontos: [...document.querySelectorAll('.c3-hb-ind i')].map(i => i.dataset.on).join(','), scrollLeft: Math.round(tr.scrollLeft),
      pequenos, cta, estouro: document.documentElement.scrollWidth - vw, stageDisplay: getComputedStyle(document.querySelector('.c3-h-stage')).display }; })()`);
  const fotoHero = async nome => { const r = await p.eval(`(() => { const h = document.getElementById('inicio').getBoundingClientRect(); return { x: 0, y: h.top + scrollY, width: document.documentElement.clientWidth, height: h.height }; })()`);
    const s = await p.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...r, scale: 1 } }); writeFileSync(join(dir, `hero-${nome}.png`), Buffer.from(s.data, 'base64')); };
  // print do trilho sem passar da tela (o print além da tela redimensiona a janela e o trilho aparece no meio do caminho)
  const fotoTrilho = async nome => { await p.eval(`window.scrollTo(0, document.querySelector('.c3-hb').getBoundingClientRect().top + scrollY - 70)`); await sleep(300);
    const r = await p.eval(`(() => { const a = document.querySelector('.c3-hb').getBoundingClientRect(); return { x: 0, y: a.top + scrollY - 8, width: document.documentElement.clientWidth, height: a.height + 16 }; })()`);
    const s = await p.send('Page.captureScreenshot', { format: 'png', clip: { ...r, scale: 1 } }); writeFileSync(join(dir, `trilho-${nome}.png`), Buffer.from(s.data, 'base64'));
    const m = await med(); return `${m.ind} ${m.scrollLeft}`; };
  const out = { inicio: await med() };
  // deslize de verdade, antes de qualquer print (eventos de toque; no Chrome headless o synthesizeScrollGesture não move o trilho
  // e, depois de um print além da tela, o toque deixa de chegar certo): do passo 1 para o 2 e de volta
  const y = await p.eval(`document.querySelector('[data-hb-trilho]').getBoundingClientRect().top + 120`);
  const sy0 = await p.eval('scrollY');
  const swipe = async (x0, x1) => { const T = (type, x) => p.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    await T('touchStart', x0); for (let k = 1; k <= 12; k++) { await T('touchMove', x0 + (x1 - x0) * k / 12); await sleep(16); } await T('touchEnd'); };
  if (y > 0 && y < H) {
    await swipe(width * 0.8, width * 0.15); await sleep(1300); const m = await med();
    out.deslizeFrente = { ind: m.ind, cur: m.abas.map(a => a.cur).join(','), scrollLeft: m.scrollLeft, slidesVisiveis: m.slidesVisiveis, sobraDireita: m.sobraDireita, paginaRolou: (await p.eval('scrollY')) !== sy0 };
    await swipe(width * 0.15, width * 0.8); await sleep(1300); const v = await med();
    out.deslizeVolta = { ind: v.ind, cur: v.abas.map(a => a.cur).join(','), scrollLeft: v.scrollLeft };
  } else out.deslize = 'trilho fora da tela: ' + y;
  // aba tocada: 3 (Atende); com movimento reduzido tem de chegar já no primeiro quadro
  await p.eval(`document.querySelectorAll('.c3-hb-aba')[2].click()`);
  await sleep(40); out.aba3_40ms = (await med()).scrollLeft;
  await sleep(900); const m3 = await med(); out.aba3 = { ind: m3.ind, pontos: m3.pontos, cur: m3.abas.map(a => a.cur).join(','), scrollLeft: m3.scrollLeft, slidesVisiveis: m3.slidesVisiveis, sobraDireita: m3.sobraDireita };
  out.foto3 = await fotoTrilho('3');
  // barra do Safari: a altura da janela muda (evento resize); o passo não pode mudar
  await p.send('Emulation.setDeviceMetricsOverride', { width, height: H - 120, deviceScaleFactor: 2, mobile: true }); await sleep(500);
  await p.send('Emulation.setDeviceMetricsOverride', { width, height: H, deviceScaleFactor: 2, mobile: true }); await sleep(600);
  { const m = await med(); out.depoisDoResize = `${m.ind} ${m.scrollLeft} ${m.abas.map(a => a.cur).join(',')}`; }
  await p.eval(`document.querySelectorAll('.c3-hb-aba')[3].click()`); await sleep(900); out.foto4 = await fotoTrilho('4');
  await p.eval(`document.querySelectorAll('.c3-hb-aba')[1].click()`); await sleep(900); out.foto2 = await fotoTrilho('2');
  await p.eval(`document.querySelectorAll('.c3-hb-aba')[0].click()`); await sleep(900); out.foto1 = await fotoTrilho('1');
  await p.eval('window.scrollTo(0,0)'); await sleep(400); await fotoHero('1');
  return out;
};
