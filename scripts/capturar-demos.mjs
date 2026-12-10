// Captura os sites-demo de design/demos/ (empresas fictícias) em WebP para site/assets/demos/.
// Uso: node scripts/capturar-demos.mjs [versao]   (padrão v1; troque a versão ao mudar uma demo: o cache de assets é de 1 ano)
// Chrome via CDP, sem dependências (Node >= 22). Cada demo sai em 1440x900 (meta ~120 KB) e 390x844 (meta ~60 KB):
// a qualidade do WebP desce de 6 em 6 até caber na meta.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const VER = process.argv[2] || 'v1';
const DEMOS = [
  ['institucional', 'vertice-contabilidade'],
  ['servicos', 'norte-climatizacao'],
  ['catalogo', 'trama-moda'],
  ['cardapio', 'grao-cafe'],
];
const SIZES = [{ w: 1440, h: 900, mobile: false, max: 120 }, { w: 390, h: 844, mobile: true, max: 60 }];
const OUT = resolve('site/assets/demos'); mkdirSync(OUT, { recursive: true });
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const DBG = 9445, sleep = ms => new Promise(r => setTimeout(r, ms));
const prof = join(tmpdir(), 'core3-demos-prof'); rmSync(prof, { recursive: true, force: true });
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
async function j(u, o) { for (let i = 0; i < 60; i++) { try { return await (await fetch(u, o)).json(); } catch { await sleep(200); } } throw new Error('sem resposta ' + u); }

try {
  await j(`http://127.0.0.1:${DBG}/json/version`);
  for (const [tipo, arq] of DEMOS) for (const s of SIZES) {
    const t = await j(`http://127.0.0.1:${DBG}/json/new?about:blank`, { method: 'PUT' });
    const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
    let id = 0; const cb = new Map(), errs = [];
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && cb.has(m.id)) { cb.get(m.id)(m); cb.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.text); };
    const send = (method, params = {}) => new Promise(r => { const i = ++id; cb.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    await send('Runtime.enable'); await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: s.w, height: s.h, deviceScaleFactor: 1, mobile: s.mobile });
    await send('Page.navigate', { url: pathToFileURL(resolve('design/demos', arq + '.html')).href });
    await sleep(800);
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => document.fonts.size)', awaitPromise: true });
    await sleep(500);
    let q = 86, buf;
    for (;;) {
      const r = await send('Page.captureScreenshot', { format: 'webp', quality: q });
      buf = Buffer.from(r.result.data, 'base64');
      if (buf.length <= s.max * 1024 || q <= 50) break;
      q -= 6;
    }
    const nome = `demo-${tipo}-${s.w}-${VER}.webp`;
    writeFileSync(join(OUT, nome), buf);
    console.log(`${nome}  ${(buf.length / 1024).toFixed(1)} KB  qualidade ${q}${errs.length ? '  ERROS: ' + errs.join(' | ') : ''}`);
    ws.close();
  }
} finally { chrome.kill(); }
