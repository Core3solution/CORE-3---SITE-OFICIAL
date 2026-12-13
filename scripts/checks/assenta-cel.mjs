// Trilhos do celular: o JS assenta no slide mais próximo quando o gesto termina (o scroll-snap do iOS pode parar no meio).
//   CHECK=scripts/checks/assenta-cel.mjs node design/rascunhos-r2/par.mjs assenta 390
// Para imitar o encaixe que não conclui, os deslizes rodam com scroll-snap-type:none (folha de estilo no head). Em cada trilho:
//   meio: deslize curto/longo sem impulso -> tem que parar num slide, com o contador igual ao slide;
//   dedo: dedo parado no meio por 500 ms -> a posição não muda (não briga com o gesto);
//   vertical: deslize vertical começando no trilho -> a página rola e o trilho não anda;
//   css: com o scroll-snap ligado, o deslize continua terminando num slide.
// Detalhe completo em %TEMP%/core3-medicoes/<rotulo>/<largura>/assenta.json; o retorno é só o resumo.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export default async (p, { width, sleep }) => {
  if (width >= 820) return null;
  const lbl = process.argv.find(a => /\//.test(a) && !/[\\:]/.test(a)) || String(width);
  await p.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  const trilhos = ['heroStep', 'problem', 'omStep', 'sgT0', 'sgT1', 'sgT2', 'sgT3'];
  const Q = k => `document.querySelector('[data-trilho="${k}"]')`;
  const preparar = async (k, snap) => {
    if (k.startsWith('sgT')) { await p.eval(`document.querySelectorAll('#segmentos .c3-sg-tab')[${k.slice(3)}].click()`); await sleep(900); }
    await p.eval(`(() => { const t = ${Q(k)}, h = document.documentElement; h.style.scrollBehavior = 'auto'; window.scrollTo(0, t.getBoundingClientRect().top + scrollY - 140); h.style.scrollBehavior = ''; let f = document.getElementById('sem-encaixe'); if (!f) { f = document.createElement('style'); f.id = 'sem-encaixe'; document.head.appendChild(f); } f.textContent = ${snap ? "''" : "'[data-trilho]{scroll-snap-type:none!important}'"}; t.scrollTo({ left: 0, behavior: 'instant' }); })()`);
    await sleep(700);
  };
  const ler = k => p.eval(`(() => { const t = ${Q(k)}, s = [...t.children], x = t.scrollLeft;
    const i = s.reduce((m, c, j) => Math.abs(c.offsetLeft - x) < Math.abs(s[m].offsetLeft - x) ? j : m, 0);
    const cont = ${k === 'heroStep' ? "document.querySelector('.c3-hb-ind span')" : k === 'problem' ? "document.querySelector('.c3-pc-ind')" : k === 'omStep' ? "document.querySelector('.c3-om-cont')" : "t.parentElement.querySelector('.c3-sgm-cont')"};
    const n = cont && cont.textContent.match(/\\d+/);
    const aba = [...document.querySelectorAll('.c3-om-aba')].findIndex(b => b.getAttribute('aria-pressed') === 'true');
    return { x: Math.round(x), desvio: Math.round(x - s[i].offsetLeft), slide: i + 1, cont: ${k === 'omStep' ? 'aba + 1' : 'n ? +n[0] : null'}, y: Math.round(scrollY), w: t.clientWidth, top: Math.round(t.getBoundingClientRect().top) }; })()`);
  const T = (type, x, y) => p.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const mover = async (x0, y0, x1, y1, passos = 12) => { for (let k = 1; k <= passos; k++) { await T('touchMove', x0 + (x1 - x0) * k / passos, y0 + (y1 - y0) * k / passos); await sleep(16); } };
  const out = {};
  for (const k of trilhos) {
    const r = out[k] = {};
    // vertical (antes dos horizontais: o gesto parado do teste do dedo atrapalha o toque sintético seguinte no headless)
    await preparar(k, true); { const a = await ler(k); const y = a.top + 120, x = width * 0.5;
      await T('touchStart', x, y); await mover(x, y, x, y - 250); await T('touchEnd'); await sleep(1400); const d = await ler(k);
      r.vertical = { rolou: d.y - a.y, trilhoAndou: d.x - a.x }; }
    // meio: para o dedo antes de soltar (sem impulso), em 35% e em 70% da largura
    for (const [nome, frac] of [['meio35', 0.35], ['meio70', 0.7]]) {
      await preparar(k, false); const a = await ler(k); const y = a.top + 40, x0 = width * 0.88, x1 = x0 - width * frac;
      await T('touchStart', x0, y); await mover(x0, y, x1, y); await sleep(150); await T('touchMove', x1, y); await sleep(100); await T('touchEnd'); await sleep(1400);
      r[nome] = await ler(k);
    }
    // dedo parado no meio
    await preparar(k, false); { const a = await ler(k); const y = a.top + 40, x0 = width * 0.88, x1 = x0 - width * 0.4;
      await T('touchStart', x0, y); await mover(x0, y, x1, y); await sleep(100); const antes = await ler(k); await sleep(500); const depois = await ler(k); await T('touchEnd'); await sleep(1400);
      r.dedo = { antes: antes.x, depois: depois.x, final: await ler(k) }; }
    // css ligado: deslize normal (com impulso)
    await preparar(k, true); { const a = await ler(k); const y = a.top + 40;
      await T('touchStart', width * 0.85, y); await mover(width * 0.85, y, width * 0.15, y, 8); await T('touchEnd'); await sleep(1600); r.css = await ler(k); }
  }
  const E = Object.entries(out), ok = m => Math.abs(m.desvio) <= 1 && m.cont === m.slide;
  const resumo = {
    falhaMeio: E.filter(([, r]) => !ok(r.meio35) || !ok(r.meio70)).map(([k, r]) => `${k} ${r.meio35.desvio}/${r.meio70.desvio}px cont ${r.meio35.cont}/${r.meio70.cont} slide ${r.meio35.slide}/${r.meio70.slide}`),
    brigaComDedo: E.filter(([, r]) => Math.abs(r.dedo.depois - r.dedo.antes) > 1 || r.dedo.antes < 20 || !ok(r.dedo.final)).map(([k, r]) => `${k} ${r.dedo.antes}->${r.dedo.depois}, final ${r.dedo.final.desvio}px`),
    vertical: E.filter(([, r]) => r.vertical.rolou < 100 || r.vertical.trilhoAndou).map(([k, r]) => `${k} pagina ${r.vertical.rolou} trilho ${r.vertical.trilhoAndou}`),
    comCss: E.filter(([, r]) => !ok(r.css) || r.css.slide < 2).map(([k, r]) => `${k} desvio ${r.css.desvio} slide ${r.css.slide} cont ${r.css.cont}`),
  };
  // trilhos com encaixe visíveis no celular que a lista acima não cobre
  resumo.outrosTrilhos = await p.eval(`[...document.querySelectorAll('*')].filter(e => { const c = getComputedStyle(e); return c.scrollSnapType !== 'none' && /auto|scroll/.test(c.overflowX) && e.clientWidth && e.scrollWidth > e.clientWidth + 1 && !e.dataset.trilho; }).map(e => e.className || e.tagName)`);
  writeFileSync(join(tmpdir(), 'core3-medicoes', lbl, 'assenta.json'), JSON.stringify(out));
  return resumo;
};
