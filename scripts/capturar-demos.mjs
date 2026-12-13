// Captura os sites-demo de design/demos/ (empresas fictícias) em WebP para site/assets/demos/.
// Uso: node scripts/capturar-demos.mjs [versao] [1440|390|tela]   (padrão v1; troque a versão ao mudar uma demo: o cache de assets é de 1 ano)
// Chrome via CDP, sem dependências (Node >= 22). Cada demo sai em 1440x900 (meta ~120 KB) e 390x844 (meta ~60 KB):
// a qualidade do WebP desce de 6 em 6 até caber na meta.
// "tela" (270x500 em DPR 2) é a da moldura de aparelho em Soluções no celular: sem hambúrguer, título de 24 px,
// nenhum texto abaixo de 12 px.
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
const SIZES = [{ w: 1440, h: 900, mobile: false, max: 120 }, { w: 390, h: 844, mobile: true, max: 60 }, { nome: 'tela', w: 270, h: 500, dpr: 2, mobile: true, max: 60 }]
  .filter(s => !process.argv[3] || String(s.nome || s.w) === process.argv[3]);
const CSS_TELA = `.menu{display:none!important}h1{font-size:24px!important;line-height:1.15!important;margin:10px 0 12px!important}
  .lead,.hero p,.head p{font-size:14px!important;line-height:1.5!important}.wrap{padding-left:16px!important;padding-right:16px!important}
  .chips{margin-left:0!important;margin-right:0!important}.hero{padding-top:18px!important}.btn{height:44px!important;font-size:14px!important}
  .logo,.status,.mbar,.cart{white-space:nowrap!important}.logo{font-size:18px!important}.status{font-size:12px!important}
  .cart{justify-content:center!important}.cart>:first-child{display:none!important}`;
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
    await send('Emulation.setDeviceMetricsOverride', { width: s.w, height: s.h, deviceScaleFactor: s.dpr || 1, mobile: s.mobile });
    await send('Page.navigate', { url: pathToFileURL(resolve('design/demos', arq + '.html')).href });
    await sleep(800);
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => document.fonts.size)', awaitPromise: true });
    if (s.nome === 'tela') await send('Runtime.evaluate', { expression: `(() => { const c = document.createElement('style'); c.textContent = ${JSON.stringify(CSS_TELA)}; document.head.appendChild(c);
      for (const e of document.body.querySelectorAll('*')) if ([...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12) e.style.fontSize = '12px'; })()` });
    await sleep(500);
    let q = 86, buf;
    for (;;) {
      const r = await send('Page.captureScreenshot', { format: 'webp', quality: q });
      buf = Buffer.from(r.result.data, 'base64');
      if (buf.length <= s.max * 1024 || q <= 50) break;
      q -= 6;
    }
    const nome = `demo-${tipo}-${s.nome || s.w}-${VER}.webp`;
    writeFileSync(join(OUT, nome), buf);
    console.log(`${nome}  ${(buf.length / 1024).toFixed(1)} KB  qualidade ${q}${errs.length ? '  ERROS: ' + errs.join(' | ') : ''}`);
    ws.close();
  }
} finally { chrome.kill(); }
