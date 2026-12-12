// Operação B-2 do celular (prancha design/referencias-mobile/04-operacao.html, quadro B-2): mede e fotografa.
//   CHECK=scripts/checks/op-b-cel.mjs node design/rascunhos-r2/par.mjs op-b 360,390,412x915
// Mede, em cada etapa 1-5: grupo da Marina no quadro, altura do quadro e topo dos botões (não podem mudar),
// sobra embaixo do slide da vez, slides visíveis (só 1), botões desligados nas pontas, texto < 14 px
// (fora caixa alta de 12), alvos < 44 px, estouro lateral; deslize por toque 1→2→1 (sem rolar a página),
// aba 4, "Próxima etapa" e prints DPR 2 da seção nas etapas 1, 3, 4 e 5.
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
  const med = () => p.eval(`(() => { const vw = document.documentElement.clientWidth, sec = document.getElementById('operacao'), om = sec.querySelector('.c3-om'), tr = sec.querySelector('[data-trilho="omStep"]');
    if (!om || !tr) return { erro: 'sem bloco do celular' };
    const slides = [...tr.children].map(s => { const r = s.getBoundingClientRect(); return { l: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height) }; });
    const vis = slides.filter(s => s.l < vw - 1 && s.l + s.w > 1), i = [...om.querySelectorAll('.c3-om-aba')].findIndex(b => b.getAttribute('aria-pressed') === 'true');
    const ativo = tr.children[i], trH = Math.round(tr.getBoundingClientRect().height);
    const visivel = e => { for (let a = e; a && a !== document.body; a = a.parentElement) { const c = getComputedStyle(a); if (c.display === 'none' || c.visibility === 'hidden') return false; } return true; };
    const pequenos = [...sec.querySelectorAll('*')].filter(e => { if (![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) return false; if (e.closest('.c3-sr') || !visivel(e)) return false; const r = e.getBoundingClientRect(); if (r.right < 1 || r.left > vw - 1) return false; const cs = getComputedStyle(e), fs = parseFloat(cs.fontSize); return fs < 14 && !(fs >= 12 && cs.textTransform === 'uppercase'); }).map(e => e.textContent.trim().slice(0, 30) + ' ' + getComputedStyle(e).fontSize);
    const alvos = [...om.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map(b => b.textContent.trim().slice(0, 20));
    const grp = [...om.querySelectorAll('.c3-om-grp')], marina = grp.findIndex(g => g.querySelector('li[data-m="true"]'));
    const nav = [...om.querySelectorAll('.c3-om-navb')], qd = om.querySelector('.c3-om-qd').getBoundingClientRect();
    const dot = om.querySelector('li[data-m="true"]'), dotX = dot ? Math.round(dot.getBoundingClientRect().left + parseFloat(getComputedStyle(dot, '::before').left)) : null;
    return { vw, secH: Math.round(sec.offsetHeight), i, cont: ativo && ativo.querySelector('.c3-om-cont').textContent.replace(/\\s+/g, ' '), trH, slideH: slides[i] && slides[i].h, sobra: trH - (slides[i] ? slides[i].h : 0),
      sobraMax: Math.max(...slides.map(s => trH - s.h)), slidesVisiveis: vis.length, scrollLeft: Math.round(tr.scrollLeft),
      marina: marina < 0 ? '-' : grp[marina].querySelector('.c3-om-gt').textContent, ciano: grp.filter(g => g.dataset.on === 'true').map(g => g.querySelector('.c3-om-gt').textContent).join(','),
      qdH: Math.round(qd.height), qdL: Math.round(qd.left), qdR: Math.round(qd.right), navTopRel: Math.round(nav[0].getBoundingClientRect().top - om.getBoundingClientRect().top), navOff: nav.map(b => b.disabled ? 1 : 0).join(''), dotX,
      pequenos, alvos, estouro: document.documentElement.scrollWidth - vw, inert: [...tr.children].map(s => s.inert ? 1 : 0).join('') }; })()`);
  const irPara = async () => { await p.eval(`(() => { const h = document.documentElement; h.style.scrollBehavior = 'auto'; window.scrollTo(0, document.querySelector('.c3-om-seg').getBoundingClientRect().top + scrollY - 80); h.style.scrollBehavior = ''; })()`); await sleep(500); };
  const aba = async i => { await p.eval(`document.querySelectorAll('.c3-om-aba')[${i}].click()`); await sleep(1100); };
  const out = { etapas: [] };
  await irPara();
  out.inicio = await med();
  if (out.inicio.erro) return out;
  // deslize por toque no trilho: 1 -> 2 -> 1
  const y = await p.eval(`Math.min(innerHeight - 60, document.querySelector('[data-trilho="omStep"]').getBoundingClientRect().top + 40)`);
  const sy0 = await p.eval('scrollY');
  const swipe = async (x0, x1) => { const T = (type, x) => p.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    await T('touchStart', x0); for (let k = 1; k <= 12; k++) { await T('touchMove', x0 + (x1 - x0) * k / 12); await sleep(16); } await T('touchEnd'); };
  if (y > 64 && y < H) {
    await swipe(width * 0.85, width * 0.15); await sleep(1300); const m = await med();
    out.deslizeFrente = { cont: m.cont, scrollLeft: m.scrollLeft, slidesVisiveis: m.slidesVisiveis, paginaRolou: (await p.eval('scrollY')) !== sy0 };
    await swipe(width * 0.15, width * 0.85); await sleep(1300); const v = await med();
    out.deslizeVolta = { cont: v.cont, scrollLeft: v.scrollLeft };
  } else out.deslize = 'trilho fora da tela: ' + y;
  // aba 4 e "Próxima etapa"
  await aba(3); { const m = await med(); out.aba4 = { cont: m.cont, marina: m.marina, inert: m.inert }; }
  await p.eval(`document.querySelectorAll('.c3-om-navb')[1].click()`); await sleep(1100); { const m = await med(); out.proxima = { cont: m.cont, marina: m.marina, navOff: m.navOff }; }
  // cada etapa
  for (let i = 0; i < 5; i++) {
    await irPara(); await aba(i); const m = await med();
    out.etapas.push({ etapa: i + 1, cont: m.cont, marina: m.marina, ciano: m.ciano, secH: m.secH, telas: +(m.secH / 844).toFixed(2), qdH: m.qdH, qd: [m.qdL, m.qdR], navTopRel: m.navTopRel, navOff: m.navOff, dotX: m.dotX, sobra: m.sobra, sobraMax: m.sobraMax, slidesVisiveis: m.slidesVisiveis, pequenos: m.pequenos, alvos: m.alvos, estouro: m.estouro });
  }
  const E = out.etapas;
  out.resumo = { qdHUnico: new Set(E.map(e => e.qdH)).size === 1, navTopUnico: new Set(E.map(e => e.navTopRel)).size === 1, marina: E.map(e => e.marina).join(' > '),
    pontas: E[0].navOff === '10' && E[4].navOff === '01', sobraMax: Math.max(...E.map(e => e.sobraMax)), pequenos: [...new Set(E.flatMap(e => e.pequenos))], alvos: [...new Set(E.flatMap(e => e.alvos))], estouro: Math.max(...E.map(e => e.estouro)) };
  // prints por último (o print além da tela redimensiona a janela)
  for (const i of [0, 2, 3, 4]) {
    await irPara(); await aba(i);
    const r = await p.eval(`(() => { const h = document.getElementById('operacao').getBoundingClientRect(); return { x: 0, y: h.top + scrollY, width: document.documentElement.clientWidth, height: h.height }; })()`);
    await p.eval(`document.querySelector('header').style.visibility='hidden'`);
    const s = await p.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...r, scale: 1 } }); writeFileSync(join(dir, `operacao-${i + 1}.png`), Buffer.from(s.data, 'base64'));
    await p.eval(`document.querySelector('header').style.visibility=''`);
  }
  return out;
};
