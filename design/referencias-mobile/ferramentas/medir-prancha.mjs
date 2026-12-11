// Mede uma prancha mobile (design/referencias-mobile/NN-*.html) no Chrome via CDP, sem dependências.
// Uso: node design/referencias-mobile/ferramentas/medir-prancha.mjs <prancha.html> [pastaDePrints] [portaDepuracao]
// Cada quadro de celular é um elemento com data-quadro="<nome>" e 390 px de largura. Para cada quadro:
//   altura e telas (844 px), texto com tamanho efetivo < 14 px (rótulos de 12 px em caixa alta curta são aceitos),
//   alvos de toque < 44x44, profundidade de caixa dentro de caixa, rolagem vertical aninhada, carrossel com item cortado.
// Com pastaDePrints, salva <prancha>-<quadro>.webp (DPR 2) de cada quadro e <prancha>.webp da prancha inteira (DPR 1).
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
const [arq, prints, dbgArg] = process.argv.slice(2);
if (!arq) { console.error('uso: node medir-prancha.mjs <prancha.html> [pastaDePrints] [porta]'); process.exit(2); }
const DBG = +(dbgArg || 9620 + Math.floor(Math.random() * 300));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const prof = join(tmpdir(), 'core3-prancha-' + DBG); rmSync(prof, { recursive: true, force: true });
const chrome = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
async function getJSON(u) { for (let i = 0; i < 60; i++) { try { return await (await fetch(u)).json(); } catch { await sleep(200); } } throw new Error('Chrome não respondeu'); }
let id = 0; const cb = new Map();
const send = (ws, method, params = {}) => { const i = ++id; ws.send(JSON.stringify({ id: i, method, params })); return new Promise((res, rej) => cb.set(i, { res, rej })); };
const MEDE = `(()=>{const out=[];
  const visD=e=>{const c=getComputedStyle(e);const b=e.getBoundingClientRect();return c.display!=='none'&&c.visibility!=='hidden'&&+c.opacity>0.05&&b.width>0&&b.height>0};
  for(const q of document.querySelectorAll('[data-quadro]')){const qb=q.getBoundingClientRect();const bgQ=getComputedStyle(q).backgroundColor;
    const peq=[],toque=[],rol=[],car=[];let prof=0,cadeia=[];
    for(const e of q.querySelectorAll('*')){if(!visD(e))continue;const c=getComputedStyle(e),b=e.getBoundingClientRect();
      const t=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');
      if(t){const esc=e.offsetWidth?b.width/e.offsetWidth:1;const ef=+(parseFloat(c.fontSize)*esc).toFixed(1);const caixaAlta=(c.textTransform==='uppercase'||!/[a-zà-ú]/.test(t))&&t.length<=40;
        if(ef<14&&!(ef>=12&&caixaAlta))peq.push({ef,txt:t.slice(0,40)})}
      if(e.matches('a,button,[role=tab],[role=button],input:not([type=hidden]),select,textarea,summary')&&(b.width<44||b.height<44))toque.push({txt:(e.getAttribute('aria-label')||e.textContent||e.placeholder||'').trim().slice(0,30),w:Math.round(b.width),h:Math.round(b.height)});
      if(e.matches('input,textarea,select')&&parseFloat(c.fontSize)<16)toque.push({txt:'campo com fonte < 16 px (zoom no iOS): '+(e.placeholder||e.name||''),w:Math.round(b.width),h:Math.round(b.height)});
      if(/(auto|scroll)/.test(c.overflowY)&&e.scrollHeight>e.clientHeight+4)rol.push({alt:e.clientHeight,conteudo:e.scrollHeight});
      if(/(auto|scroll|hidden)/.test(c.overflowX)&&e.scrollWidth>e.clientWidth+4){const vr=b;const kids=[...e.children].filter(visD);const cortado=kids.filter(k=>{const r=k.getBoundingClientRect();return r.left<vr.right-2&&r.right>vr.right+2}).length;car.push({itens:kids.length,cortado})}
      const ehCaixa=x=>{const cc=getComputedStyle(x);const bb=x.getBoundingClientRect();if(bb.width<60||bb.height<40)return false;const r=parseFloat(cc.borderTopLeftRadius)||0;
        const borda=['Top','Right','Bottom','Left'].filter(l=>parseFloat(cc['border'+l+'Width'])>0&&!/, 0\\)$/.test(cc['border'+l+'Color'])).length>=3;
        const fundo=cc.backgroundColor!=='rgba(0, 0, 0, 0)'&&cc.backgroundColor!==bgQ;return r>=6&&(borda||fundo)};
      if(ehCaixa(e)){let d=0,ch=[];for(let a=e;a&&a!==q;a=a.parentElement)if(ehCaixa(a)){d++;ch.unshift(a.tagName+(a.getAttribute('data-nome')?'['+a.getAttribute('data-nome')+']':''))}if(d>prof){prof=d;cadeia=ch}}}
    out.push({quadro:q.getAttribute('data-quadro'),largura:Math.round(qb.width),altura:Math.round(qb.height),telas844:+(qb.height/844).toFixed(2),textoAbaixo14:peq.length,exemplos:peq.slice(0,8),alvosAbaixo44:toque,profundidadeCaixa:prof,cadeia,rolagemVerticalAninhada:rol,carrosselComItemCortado:car.filter(c=>c.cortado>0)});
  }
  return out})()`;
try {
  await getJSON(`http://127.0.0.1:${DBG}/json/version`);
  const t = await (await fetch(`http://127.0.0.1:${DBG}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && cb.has(m.id)) { const { res, rej } = cb.get(m.id); cb.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
  const ev = async x => { const r = await send(ws, 'Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text); return r.result.value; };
  await send(ws, 'Page.enable'); await send(ws, 'Runtime.enable');
  await send(ws, 'Emulation.setDeviceMetricsOverride', { width: 1700, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send(ws, 'Page.navigate', { url: pathToFileURL(resolve(arq)).href });
  await sleep(2500); await ev('document.fonts && document.fonts.ready.then(()=>1)'); await sleep(300);
  const r = await ev(MEDE);
  if (prints) {
    mkdirSync(prints, { recursive: true }); const nome = basename(arq, '.html');
    const W = await ev('Math.ceil(document.documentElement.scrollWidth)'), H = await ev('Math.ceil(document.documentElement.scrollHeight)');
    const full = await send(ws, 'Page.captureScreenshot', { format: 'webp', quality: 80, captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: Math.min(H, 16000), scale: 1 } });
    writeFileSync(join(prints, `${nome}.webp`), Buffer.from(full.data, 'base64'));
    const qs = await ev(`[...document.querySelectorAll('[data-quadro]')].map(q=>{const b=q.getBoundingClientRect();return {n:q.getAttribute('data-quadro'),x:b.left+scrollX,y:b.top+scrollY,w:b.width,h:b.height}})`);
    for (const q of qs) { const s = await send(ws, 'Page.captureScreenshot', { format: 'webp', quality: 82, captureBeyondViewport: true, clip: { x: q.x, y: q.y, width: q.w, height: Math.min(q.h, 8000), scale: 2 } }); writeFileSync(join(prints, `${nome}-${q.n.replace(/[^\w-]+/g, '_')}.webp`), Buffer.from(s.data, 'base64')); }
  }
  console.log(JSON.stringify(r, null, 1));
  if (!r.length) console.log('AVISO: nenhum elemento com data-quadro encontrado');
} catch (e) { console.error(e); process.exitCode = 1; } finally { chrome.kill(); }
