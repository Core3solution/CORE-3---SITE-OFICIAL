// Teste de "pessoa real" (Fase 4): Fast 3G, cache desligado, entradas reais (roda do mouse, arrasto, toque, digitação).
// Uso: node scripts/checks/persona.mjs [pastaDoSite] [porta]   (saída em <tmp>/core3-medicoes/persona/)
// Roteiro em 1440×900 (mouse) e 390×844 (toque): chega, rola até Problemas, tenta arrastar com mouse e com toque,
// clica num segmento, abre a CLARA e vai até o fim. Registra FPS mínimo, pulos, se dá para descobrir que arrasta e onde travou.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [siteDir = 'site', portArg = '8095'] = process.argv.slice(2);
const PORT = Number(portArg), DBG = 9350;
const OUT = join(tmpdir(), 'core3-medicoes', 'persona'); mkdirSync(OUT, { recursive: true });
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const FAST3G = { offline: false, latency: 562.5, downloadThroughput: 180000, uploadThroughput: 84375 }; // perfil "Fast 3G" do DevTools

const srv = spawn('python', ['-m', 'http.server', String(PORT), '--directory', siteDir], { stdio: 'ignore' });
const prof = join(tmpdir(), 'core3-medicoes', 'chrome-prof-persona'); rmSync(prof, { recursive: true, force: true });
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });

async function open() {
  for (let i = 0; i < 50; i++) { try { await (await fetch(`http://127.0.0.1:${DBG}/json/version`)).json(); break; } catch { await sleep(200); } }
  const t = await (await fetch(`http://127.0.0.1:${DBG}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const cb = new Map(), hs = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && cb.has(m.id)) { const { res, rej } = cb.get(m.id); cb.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } else hs.forEach(h => h(m)); };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; cb.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  return { ws, send, ev, on: h => hs.push(h) };
}

// FPS: laço de rAF guardando a duração de cada quadro; FPS mínimo = pior janela de 500 ms
const FPS_PROBE = `window.__ft=[];(function f(t){const a=window.__fl;window.__fl=t;if(a)window.__ft.push([t,t-a]);requestAnimationFrame(f)})(0);`;
const FPS_READ = `(() => { const ft = window.__ft || []; if (!ft.length) return null; const win = []; let s = 0, n = 0, t0 = ft[0][0];
  for (const [t, d] of ft) { s += d; n++; if (t - t0 >= 500) { win.push(1000 * n / s); s = 0; n = 0; t0 = t; } }
  const all = ft.map(x => x[1]); const avg = 1000 * all.length / all.reduce((a, b) => a + b, 0);
  return { medio: +avg.toFixed(1), minimoJanela500ms: +Math.min(...win).toFixed(1), quadrosAcimaDe50ms: all.filter(d => d > 50).length, piorQuadroMs: Math.round(Math.max(...all)) }; })()`;
const ACTIVE = id => `(() => { const s = document.getElementById('${id}'); const tabs = [...s.querySelectorAll('button[aria-pressed]')].filter(b => !b.closest('[data-hs-view]')); return tabs.findIndex(b => b.getAttribute('aria-pressed') === 'true'); })()`;

async function run(width, height, touch) {
  const p = await open(); const log = { viewport: `${width}x${height}`, entrada: touch ? 'toque' : 'mouse', travou: [], pulos: [] };
  const exc = []; p.on(m => { if (m.method === 'Runtime.exceptionThrown') exc.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
  for (const d of ['Runtime', 'Network', 'Page']) await p.send(d + '.enable');
  await p.send('Network.setCacheDisabled', { cacheDisabled: true });
  await p.send('Network.emulateNetworkConditions', FAST3G);
  await p.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: touch });
  await p.send('Emulation.setTouchEmulationEnabled', touch ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: FPS_PROBE + "window.__cls=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch(e){}" });
  const t0 = Date.now(); let loaded = false; p.on(m => { if (m.method === 'Page.loadEventFired') loaded = true; });
  await p.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  while (!loaded && Date.now() - t0 < 60000) await sleep(200);
  log.cargaS = +((Date.now() - t0) / 1000).toFixed(1); await sleep(1500); await p.ev('window.__ft = []'); // FPS só da interação, sem a carga
  const shot = async n => { const s = await p.send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(OUT, `${width}-${n}.png`), Buffer.from(s.data, 'base64')); };
  const mouse = (type, x, y, extra = {}) => p.send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1, ...extra });
  const tap = async (x, y) => { await p.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await sleep(60); await p.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  const click = async (x, y) => { if (touch) return tap(x, y); await mouse('mouseMoved', x, y); await mouse('mousePressed', x, y); await sleep(50); await mouse('mouseReleased', x, y); };
  const swipe = async (x0, y0, dx, dy, steps = 12) => { await p.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] }); for (let k = 1; k <= steps; k++) { await p.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + dx * k / steps, y: y0 + dy * k / steps }] }); await sleep(16); } await p.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  // rola "como gente": roda do mouse no desktop, deslizar no celular; anota saltos de rolagem maiores que 1,2 tela num passo
  const scrollUntil = async (cond, max = 120) => {
    for (let k = 0; k < max; k++) {
      if (await p.ev(cond)) return true;
      const y0 = await p.ev('scrollY');
      if (touch) await swipe(width / 2, height * 0.75, 0, -height * 0.4, 24); else await p.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: width / 2, y: height / 2, deltaX: 0, deltaY: 120 });
      await sleep(220);
      const y1 = await p.ev('scrollY'); if (Math.abs(y1 - y0) > height * 1.2) log.pulos.push(`rolagem saltou ${Math.round(y1 - y0)} px num passo (y ${Math.round(y0)}→${Math.round(y1)})`);
    }
    return false;
  };
  const rectOf = js => p.ev(`(() => { const e = ${js}; if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  const clickEl = async (js, nome) => { const r = await rectOf(js); if (!r) { log.travou.push('não achou: ' + nome); return false; } await sleep(1000); await click(r.x, r.y); return true; };

  // 1. chega e rola até Problemas
  await shot('1-chegada');
  if (!await scrollUntil(`document.getElementById('problemas').getBoundingClientRect().top <= 70`)) log.travou.push('não chegou em Problemas rolando');
  await sleep(1500);
  // 2. dá para descobrir sozinho que arrasta? (pedaço do slide seguinte, setas, barra, cursor)
  log.descoberta = await p.ev(`(() => { const s = document.getElementById('problemas'), v = s.querySelector('[data-hs-view]'), sl = [...s.querySelectorAll('[data-hs-slide]')], vr = v.getBoundingClientRect(), tabs = [...s.querySelectorAll('button[aria-pressed]')].filter(b => !b.closest('[data-hs-view]')), at = Math.max(0, tabs.findIndex(b => b.getAttribute('aria-pressed') === 'true')), r = sl[Math.min(at + 1, sl.length - 1)].getBoundingClientRect();
    const nav = [...s.querySelectorAll('[data-hs-nav]')].filter(b => getComputedStyle(b).visibility === 'visible' && b.getBoundingClientRect().width > 0);
    const bar = s.querySelector('[data-hs-bar]');
    return { chegouNoSlide: at + 1, slideSeguinteVisivelPx: Math.round(Math.max(0, Math.min(vr.right, innerWidth, r.right) - Math.max(vr.left, 0, r.left))), setasVisiveis: nav.length, barraPx: bar ? Math.round(bar.parentElement.getBoundingClientRect().height) : 0, cursor: getComputedStyle(v).cursor }; })()`);
  log.descoberta.daParaDescobrir = log.descoberta.slideSeguinteVisivelPx >= 24 || log.descoberta.setasVisiveis > 0;
  await shot('2-problemas');
  // 3. tenta arrastar: mouse (ponto do slide ativo que não é botão) e toque
  const pt = await p.ev(`(() => { const v = document.querySelector('#problemas [data-hs-view]').getBoundingClientRect();
    for (const fx of [0.5, 0.35, 0.65, 0.2, 0.8]) for (const fy of [0.5, 0.3, 0.7]) { const x = v.left + v.width * fx, y = Math.max(v.top, 80) + (Math.min(v.bottom, innerHeight) - Math.max(v.top, 80)) * fy; const e = document.elementFromPoint(x, y); if (e && e.closest('[data-hs-view]') && !e.closest('a,button,input,label')) return { x, y }; } return null; })()`);
  log.arrasto = {};
  const antes = await p.ev(ACTIVE('problemas'));
  if (!pt) log.travou.push('sem ponto livre para arrastar em Problemas');
  else {
    await mouse('mouseMoved', pt.x, pt.y); await mouse('mousePressed', pt.x, pt.y);
    for (let k = 1; k <= 12; k++) { await mouse('mouseMoved', pt.x - 25 * k, pt.y, { buttons: 1 }); await sleep(16); }
    await mouse('mouseReleased', pt.x - 300, pt.y); await sleep(1800);
    const dm = await p.ev(ACTIVE('problemas')); log.arrasto.mouse = `slide ${antes + 1} → ${dm + 1}` + (dm === antes ? (touch ? ' (celular: o arrasto é por toque)' : ' — NÃO ANDOU') : '');
    if (dm === antes && !touch) log.travou.push('arrastar com mouse não trocou de slide');
    const b2 = await p.ev(ACTIVE('problemas'));
    await swipe(pt.x, pt.y, -Math.min(260, width * 0.6), 0); await sleep(1800);
    const dt = await p.ev(ACTIVE('problemas')); log.arrasto.toque = `slide ${b2 + 1} → ${dt + 1}` + (dt === b2 ? (touch ? ' — NÃO ANDOU' : ' (modo trava: toque rola a página, não o carrossel)') : '');
    if (dt === b2 && touch) log.travou.push('deslizar com o dedo não trocou de slide');
  }
  await shot('3-depois-do-arrasto');
  // 4. clica num segmento
  await scrollUntil(`document.getElementById('segmentos').getBoundingClientRect().top <= innerHeight * 0.4`, 160);
  const segAntes = await p.ev(`[...document.querySelectorAll('#segmentos button')].map(b => b.getAttribute('aria-pressed') + '' + b.getAttribute('aria-selected')).join()`);
  await clickEl(`[...document.querySelectorAll('#segmentos button')][1]`, 'botão de segmento'); await sleep(1200);
  const segDepois = await p.ev(`[...document.querySelectorAll('#segmentos button')].map(b => b.getAttribute('aria-pressed') + '' + b.getAttribute('aria-selected')).join()`);
  log.segmento = segAntes !== segDepois ? 'mudou a seleção' : 'nada mudou';
  if (segAntes === segDepois) log.travou.push('clique no segmento não mudou nada visível no DOM');
  await shot('4-segmento');
  // 5. abre a CLARA e vai até o fim, com toques/cliques reais e digitação
  const btn = t => `[...document.querySelectorAll('#diagnostico-form button')].find(b => b.textContent.trim().replace(/\\s+/g,' ').startsWith(${JSON.stringify(t)}))`;
  const passos = [['Perco oportunidades de venda'], ['Continuar', 1800], ['Comércios'], ['2 a 9 pessoas'], ['Continuar', 1800], ['WhatsApp'], ['Não tenho'], ['Continuar', 1800], ['Quero receber o contato', 1800]];
  await p.ev(`document.getElementById('diagnostico-form').scrollIntoView({ behavior: 'instant' })`); await sleep(2500);
  for (const [t, w = 350] of passos) { if (!await clickEl(btn(t), 'CLARA: ' + t)) break; await sleep(w); }
  for (const [ph, v] of [['Como podemos te chamar?', 'Teste Silva'], ['(00) 00000-0000', '11912345678'], ['voce@empresa.com.br', 'teste@exemplo.com']]) {
    if (!await clickEl(`[...document.querySelectorAll('#diagnostico-form input')].find(i => i.placeholder === ${JSON.stringify(ph)})`, 'campo ' + ph)) continue;
    await sleep(200); await p.send('Input.insertText', { text: v }); await sleep(200);
  }
  await clickEl(`document.querySelector('#diagnostico-form input[type=checkbox]')`, 'consentimento'); await sleep(300);
  await shot('5-clara-contato');
  await clickEl(btn('Enviar solicitação'), 'Enviar solicitação'); await sleep(2500);
  log.claraFim = await p.ev(`(() => { const a = document.querySelector('#diagnostico-form [role=alert]'); const l = document.querySelector('[data-chat-log]'); return { alerta: a ? a.textContent.trim().slice(0, 120) : '', ultimaMensagem: l ? l.innerText.trim().split(/\\n+/).slice(-2).join(' | ').slice(0, 200) : '' }; })()`);
  await shot('6-clara-fim');
  log.fps = await p.ev(FPS_READ);
  log.cls = +(await p.ev('window.__cls')).toFixed(4);
  log.excecoes = exc;
  p.ws.close();
  return log;
}

try {
  const res = [await run(1440, 900, false), await run(390, 844, true)];
  writeFileSync(join(OUT, 'result.json'), JSON.stringify(res, null, 2));
  console.log(JSON.stringify(res, null, 2));
  console.log('capturas em', OUT);
} finally { chrome.kill(); srv.kill(); }
