// Verificação da Fase 4 (uso: CHECK=scripts/checks/verificacao.mjs node scripts/medir.mjs <rotulo>).
import clara from './clara.mjs';
import { tabWalk } from './fase3.mjs';
const TXT = { Enter: String.fromCharCode(13), ' ': ' ' };
const key = async (p, k, code, vk) => { await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, ...(TXT[k] ? { text: TXT[k] } : {}) }); await p.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk }); };
export default async (p, ctx) => {
  const { width, sleep, shot } = ctx;
  const r = {};
  await p.eval('window.scrollTo(0,0)'); await sleep(400);
  r.secoes = await p.eval(`['inicio','problemas','solucoes','operacao','segmentos','diagnostico','faq','contato'].map(id => { const e = document.getElementById(id); return id + ':' + (e ? Math.round(e.getBoundingClientRect().height) : 'FALTA'); })`);
  r.overflowX = await p.eval('document.documentElement.scrollWidth - innerWidth');
  // conteúdo escondido (opacidade 0) dentro do main depois de rolar tudo
  r.invisiveis = await p.eval(`[...document.querySelectorAll('main h2, main h3, main p, main button')].filter(e => { let n = e, o = 1; while (n && n !== document.body) { o *= +getComputedStyle(n).opacity; n = n.parentElement; } const b = e.getBoundingClientRect(); return o < 0.05 && b.width > 0 && !e.closest('[data-hs-slide]'); }).length`);
  if (width < 820) {
    r.menu = [];
    r.menu.push(await p.eval(`(() => { const b = document.querySelector('header button[aria-expanded]'); b.click(); return 'aberto? ' + b.getAttribute('aria-label'); })()`)); await sleep(300);
    r.menu.push(await p.eval(`document.querySelectorAll('nav[aria-label="Menu móvel"] a').length + ' links no menu'`));
    if (shot) await shot('menu-aberto');
    await p.eval(`document.querySelector('header button[aria-expanded]').focus()`);
    await key(p, 'Escape', 'Escape', 27); await sleep(300);
    r.menu.push(await p.eval(`'após Esc: ' + (document.querySelector('nav[aria-label="Menu móvel"]') ? 'CONTINUA ABERTO' : 'fechado')`));
    r.menu.push(await p.eval(`(() => { const a = document.querySelector('nav[aria-label="Menu móvel"] a[href="#faq"]'); if (!a) return 'sem link'; a.click(); return 'clicou Dúvidas'; })()`)); await sleep(1200);
    r.menu.push(await p.eval(`'após link: ' + (document.querySelector('nav[aria-label="Menu móvel"]') ? 'CONTINUA ABERTO' : 'fechado') + ', faq.top=' + Math.round(document.getElementById('faq').getBoundingClientRect().top)`));
  }
  // Tab desde o topo
  await p.eval('window.scrollTo(0,0); document.activeElement && document.activeElement.blur(); document.body.focus()'); await sleep(300);
  const seq = [];
  for (let i = 0; i < 30; i++) {
    await key(p, 'Tab', 'Tab', 9); await sleep(60);
    seq.push(await p.eval(`(() => { const e = document.activeElement; if (!e || e === document.body) return 'body'; const cs = getComputedStyle(e); const vis = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0; const b = e.getBoundingClientRect(); return (vis ? '' : '[SEM FOCO VISÍVEL] ') + e.tagName.toLowerCase() + ':' + (e.getAttribute('aria-label') || e.textContent.trim().replace(/\\s+/g, ' ').slice(0, 28)) + (b.width === 0 ? ' [0px]' : ''); })()`));
  }
  r.tab = seq;
  // Tab dentro dos carrosséis de Problemas e Soluções: todo controle focado tem de estar no slide ativo, aceso e na tela
  r.tabCarrossel = { problemas: await tabWalk(p, sleep, 'problemas'), solucoes: await tabWalk(p, sleep, 'solucoes') };
  r.tabCarrossel.ok = r.tabCarrossel.problemas.ruins === 0 && r.tabCarrossel.solucoes.ruins === 0;
  // links de contato e privacidade
  r.links = await p.eval(`[...document.querySelectorAll('a[href^="mailto:"], a[href*="instagram"], a[href*="wa.me"], a[href$="privacidade.html"]')].map(a => a.getAttribute('href'))`);
  // abaixo de 820 px a CLARA é a folha (CLARA A): o fluxo dela é medido por scripts/checks/clara-a-cel.mjs
  if (ctx.width < 820) { r.clara = 'celular: ver clara-a-cel.mjs'; return r; }
  // Enter numa opção da CLARA
  await p.eval(`document.getElementById('diagnostico-form').scrollIntoView()`); await sleep(1800);
  r.enter = [];
  r.enter.push(await p.eval(`(() => { const b = [...document.querySelectorAll('#diagnostico-form [role=radio]')][1]; b.focus(); return 'foco: ' + b.textContent.trim(); })()`));
  await key(p, 'Enter', 'Enter', 13); await sleep(300);
  r.enter.push(await p.eval(`'aria-checked=' + [...document.querySelectorAll('#diagnostico-form [role=radio]')][1].getAttribute('aria-checked')`));
  r.enter.push(await p.eval(`(() => { const b = [...document.querySelectorAll('#diagnostico-form button')].find(b => b.textContent.trim() === 'Continuar'); b.focus(); return 'foco Continuar'; })()`));
  await key(p, 'Enter', 'Enter', 13); await sleep(1800);
  r.enter.push(await p.eval(`'etapa ativa: ' + ([...document.querySelectorAll('#diagnostico-form [aria-current=step]')].map(e => e.textContent.trim()).join() || '?')`));
  // links de contato e privacidade
  r.links = await p.eval(`[...document.querySelectorAll('a[href^="mailto:"], a[href*="instagram"], a[href*="wa.me"], a[href$="privacidade.html"]')].map(a => a.getAttribute('href'))`);
  // fluxo completo da CLARA (recarrega a página para começar limpo)
  await p.send('Page.reload', {}); await sleep(3000);
  const c = await clara(p, ctx);
  r.clara = { steps: c.steps, errVazio: c.errVazio, fim: c.fim.slice(-110) };
  return r;
};
