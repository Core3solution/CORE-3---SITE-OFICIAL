// Medição via Chrome DevTools Protocol, sem dependências (Node >= 22 tem WebSocket global).
// Uso: node scripts/medir.mjs [rotulo] [pastaDoSite] [porta]   (saída em <tmp>/core3-medicoes/<rotulo>)
// Sobe python -m http.server (saída visível), abre a página em 1440 e 390 px,
// coleta console, exceções, requisições com falha, bytes transferidos e salva screenshots.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const [label = 'run', siteDir = 'site', portArg = '8080'] = process.argv.slice(2);
const PORT = Number(portArg), DBG = Number(process.env.DBG || 9333); // DBG=porta de depuração, para rodar vários Chromes em paralelo
const OUT = join(tmpdir(), 'core3-medicoes', label); mkdirSync(OUT, { recursive: true });
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// SERVER=script.py troca o http.server por outro servidor (recebe porta e pasta), ex.: para testar POST do formulário
const srv = spawn('python', process.env.SERVER ? [process.env.SERVER, String(PORT), siteDir] : ['-m', 'http.server', String(PORT), '--directory', siteDir], { stdio: 'inherit' });
const prof = join(tmpdir(), 'core3-medicoes', 'chrome-prof-' + label); rmSync(prof, { recursive: true, force: true });
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });

async function getJSON(u) { for (let i = 0; i < 50; i++) { try { const r = await fetch(u); return await r.json(); } catch { await sleep(200); } } throw new Error('sem resposta ' + u); }

export class Page {
  constructor(ws) { this.ws = ws; this.id = 0; this.cb = new Map(); this.handlers = []; ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && this.cb.has(m.id)) { const { res, rej } = this.cb.get(m.id); this.cb.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } else this.handlers.forEach(h => h(m)); }; }
  send(method, params = {}) { const id = ++this.id; this.ws.send(JSON.stringify({ id, method, params })); return new Promise((res, rej) => this.cb.set(id, { res, rej })); }
  on(h) { this.handlers.push(h); }
  async eval(expr) { const r = await this.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; }
}

async function openPage() {
  await getJSON(`http://127.0.0.1:${DBG}/json/version`);
  const t = await (await fetch(`http://127.0.0.1:${DBG}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  return new Page(ws);
}

async function run(width, height, mobile, opts = {}) {
  const p = await openPage();
  const log = { console: [], exceptions: [], failed: [], requests: {}, bytes: 0 };
  p.on(m => {
    const P = m.params;
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'assert'].includes(P.type)) log.console.push(`${P.type}: ${P.args.map(a => a.value ?? a.description).join(' ')}`);
    if (m.method === 'Runtime.exceptionThrown') log.exceptions.push(P.exceptionDetails.exception?.description || P.exceptionDetails.text);
    if (m.method === 'Log.entryAdded' && ['error', 'warning'].includes(P.entry.level)) log.console.push(`log-${P.entry.level}: ${P.entry.text} ${P.entry.url || ''}`);
    if (m.method === 'Network.requestWillBeSent') log.requests[P.requestId] = { url: P.request.url };
    if (m.method === 'Network.responseReceived') { const r = log.requests[P.requestId]; if (r) { r.status = P.response.status; r.type = P.type; } }
    if (m.method === 'Network.loadingFinished') { const r = log.requests[P.requestId]; if (r) r.bytes = P.encodedDataLength; log.bytes += P.encodedDataLength; }
    if (m.method === 'Network.loadingFailed') log.failed.push(`${log.requests[P.requestId]?.url} ${P.errorText}`);
  });
  for (const d of ['Runtime', 'Log', 'Network', 'Page']) await p.send(d + '.enable');
  await p.send('Network.setCacheDisabled', { cacheDisabled: true });
  // coleta violações de CSP (inclusive Report-Only) direto na página
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: "window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push((e.disposition||'')+' '+e.violatedDirective+' '+(e.blockedURI||'')))" });
  // CLS: soma dos layout-shift sem input recente, com o elemento que mais mexeu
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: "window.__cls={load:0,total:0,top:[]};try{new PerformanceObserver(l=>{for(const e of l.getEntries()){if(e.hadRecentInput)continue;window.__cls.total+=e.value;if(performance.now()<window.__clsLoadEnd)window.__cls.load+=e.value;const n=(e.sources||[])[0]&&e.sources[0].node;const d=n&&(n.nodeType===1?n:n.parentElement),sc=d&&d.closest&&d.closest('section'),s0=(e.sources||[])[0];window.__cls.top.push([+e.value.toFixed(4),Math.round(e.startTime),n?(n.id?'#'+n.id:n.nodeName)+(n.getAttribute&&n.getAttribute('data-screen-label')?'['+n.getAttribute('data-screen-label')+']':''):'?',sc?sc.id:'',d&&typeof d.className==='string'?d.className.slice(0,40):'',s0?[Math.round(s0.previousRect.y),Math.round(s0.currentRect.y),Math.round(s0.previousRect.height),Math.round(s0.currentRect.height)]:null,Math.round(scrollY)])}}).observe({type:'layout-shift',buffered:true})}catch(e){};window.__clsLoadEnd=3500" });
  if (process.env.PRE) await p.send('Page.addScriptToEvaluateOnNewDocument', { source: readFileSync(process.env.PRE, 'utf8') }); // PRE=arquivo.js: script extra injetado antes da página
  await p.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  if (process.env.NOJS) await p.send('Emulation.setScriptExecutionDisabled', { value: true }); // NOJS=1 testa o <noscript>
  if (opts.reduce || process.env.REDUCE) await p.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await p.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/${opts.path || ''}` });
  await sleep(3500);
  const tag = `${width}${opts.reduce ? '-reduce' : ''}${opts.path ? '-' + opts.path.replace(/\W/g, '_') : ''}`;
  const shot = async name => { const s = await p.send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(OUT, `${tag}-${name}.png`), Buffer.from(s.data, 'base64')); };
  await shot('top');
  // rola a página inteira para disparar reveals e cargas tardias
  const H = await p.eval('document.documentElement.scrollHeight');
  for (let y = 0, k = 0; y < H; y += Math.round(height * 0.7), k++) { await p.eval(`window.scrollTo(0, ${y})`); await sleep(120); if (process.env.SHOTS) { await sleep(500); await shot("s" + String(k).padStart(2, "0")); } }
  await sleep(1500);
  const info = await p.eval(`({ scrollH: document.documentElement.scrollHeight, doctypes: document.documentElement.outerHTML.length, lang: document.documentElement.lang, title: document.title, bodyBg: getComputedStyle(document.body).backgroundColor, imgs: document.images.length })`);
  const csp = await p.eval('window.__csp || []');
  const cls = await p.eval('(() => { const c = window.__cls || {}; return { load: +(c.load||0).toFixed(4), total: +(c.total||0).toFixed(4), maiores: (c.top||[]).sort((a,b)=>b[0]-a[0]).slice(0,5) }; })()');
  for (const r of Object.values(log.requests)) if (r.status >= 400) log.failed.push(`${r.url} HTTP ${r.status}`);
  if (opts.after) await opts.after(p, shot, log);
  // CHECK=arquivo.mjs: export default async (page, { width, shot, sleep }) => resultado — roda verificações extras
  const check = process.env.CHECK ? await (await import(pathToFileURL(resolve(process.env.CHECK)).href)).default(p, { width, shot, sleep }) : undefined;
  const byType = {}; for (const r of Object.values(log.requests)) { const k = r.type || '?'; byType[k] = (byType[k] || 0) + (r.bytes || 0); }
  const res = { viewport: tag, ...info, requests: Object.keys(log.requests).length, transferredKB: +(log.bytes / 1024).toFixed(1), byTypeKB: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, +(v / 1024).toFixed(1)])), console: [...log.console], exceptions: [...log.exceptions], failed: [...log.failed], /* cópias: eventos que chegam depois de derrubar o servidor não entram */ csp, cls, check };
  p.ws.close();
  return res;
}

export async function main(extra) {
  const results = [];
  try {
    await getJSON(`http://127.0.0.1:${DBG}/json/version`);
    if (!process.env.ONLY) { // ONLY=1: só as larguras de extra (usado pelo disparador paralelo)
      results.push(await run(1440, 900, false));
      results.push(await run(390, 844, true));
    }
    if (extra) for (const e of extra) results.push(await run(e.w, e.h, e.mobile, e));
  } finally { chrome.kill(); srv.kill(); }
  writeFileSync(join(OUT, 'result.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
  console.log('screenshots em', OUT);
}

if (process.argv[1] && process.argv[1].endsWith('medir.mjs')) main().catch(e => { console.error(e); chrome.kill(); srv.kill(); process.exit(1); });
