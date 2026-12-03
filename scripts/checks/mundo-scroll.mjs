// Verifica o "mundo atravessando a página" (docs/mundo-scroll.md): compara duas pastas do site (ex.: main exportada x site/) sem injeção.
// Diferença ao pixel nas posições, estado da camada (classe c3w, opacidade, transform), console, overflow lateral e FPS opcional.
// Uso: git archive main site | tar -x -C <tmp>; node scripts/checks/mundo-scroll.mjs <tmp>/site site <pastaSaida> [fps]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [BASE, NOVO, OUT, fpsArg] = process.argv.slice(2);
const DO_FPS = fpsArg === 'fps';
mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DBG = 9361;
const srvA = spawn('python', ['-m', 'http.server', '8098', '--directory', BASE], { stdio: 'ignore' });
const srvB = spawn('python', ['-m', 'http.server', '8099', '--directory', NOVO], { stdio: 'ignore' });
const prof = join(tmpdir(), 'c3', 'verif-mundo'); rmSync(prof, { recursive: true, force: true });
const chrome = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
async function getJSON(u) { for (let i = 0; i < 60; i++) { try { return await (await fetch(u)).json(); } catch { await sleep(200); } } throw new Error('sem resposta'); }

async function open() {
  await getJSON(`http://127.0.0.1:${DBG}/json/version`);
  const t = await (await fetch(`http://127.0.0.1:${DBG}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const cb = new Map(); const logs = [];
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && cb.has(m.id)) { const { res, rej } = cb.get(m.id); cb.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } else if (m.method === 'Runtime.exceptionThrown') logs.push('EXC ' + m.params.exceptionDetails.exception?.description); else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') logs.push('ERR ' + JSON.stringify(m.params.args.map(a => a.value))); };
  const send = (method, params = {}) => { const i = ++id; ws.send(JSON.stringify({ id: i, method, params })); return new Promise((res, rej) => cb.set(i, { res, rej })); };
  const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  for (const d of ['Runtime', 'Page']) await send(d + '.enable');
  return { ws, send, ev, logs };
}

const FREEZE = "document.getAnimations().forEach(a=>{try{a.currentTime=5000;a.pause()}catch(e){}});document.getAnimations().length";
const STATE = `(()=>{const c=document.documentElement.classList.contains('c3w');const els=[...document.querySelectorAll('img[src*="hero-horizon"]')].filter(e=>getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden');return {c3w:c,y:Math.round(scrollY),vis:els.map(e=>{const s=getComputedStyle(e);return {id:e.id||'(sem id)',pos:s.position,op:+(+s.opacity).toFixed(3),wo:e.style.getPropertyValue('--c3wo'),tr:s.transform,top:Math.round(e.getBoundingClientRect().top)}})}})()`;
const FPS = `(async()=>{const max=document.documentElement.scrollHeight-innerHeight;window.scrollTo(0,0);await new Promise(r=>setTimeout(r,400));const d=[];let y=0,last=performance.now();await new Promise(res=>{const f=t=>{const dt=t-last;last=t;d.push(dt);y+=1.4*dt;window.scrollTo(0,y);if(y<max)requestAnimationFrame(f);else res()};requestAnimationFrame(t=>{last=t;requestAnimationFrame(f)})});d.sort((a,b)=>a-b);const n=d.length,sum=d.reduce((a,b)=>a+b,0);return{fpsMedio:+(1000*n/sum).toFixed(1),fpsP1:+(1000/d[Math.floor(n*0.99)]).toFixed(1),acima34ms:d.filter(x=>x>34).length}})()`;

async function capture(port, width, height, mobile, reduce, tag) {
  const p = await open();
  await p.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  if (reduce) await p.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await p.send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await sleep(4500);
  const shots = {}, states = {};
  const shot = async name => { await p.ev(FREEZE); await sleep(300); const s = await p.send('Page.captureScreenshot', { format: 'png' }); shots[name] = s.data; writeFileSync(join(OUT, `${tag}-${width}${reduce ? '-reduce' : ''}-${name}.png`), Buffer.from(s.data, 'base64')); states[name] = await p.ev(STATE); };
  let fps = null;
  if (DO_FPS && !reduce) { fps = []; for (let i = 0; i < 3; i++) fps.push(await p.ev(FPS)); await p.ev('window.scrollTo(0,0)'); await sleep(1500); }
  await shot('p0-topo');
  const pos = await p.ev(`(()=>{const t=id=>Math.round(document.getElementById(id).getBoundingClientRect().top+scrollY);const H=innerHeight;return {'p1-saindo-do-hero':Math.round(H*0.55),'p2-problemas':t('problemas')+Math.round(H*0.3),'p3-borda-solucoes':t('solucoes')-Math.round(H*0.5),'p4-operacao':t('operacao')+Math.round(H*0.1),'p5-clara':t('diagnostico')+Math.round(H*0.1),'p6-rodape':document.documentElement.scrollHeight}})()`);
  for (const [k, y] of Object.entries(pos)) { await p.ev(`window.scrollTo(0,${y})`); await sleep(1300); await shot(k); }
  await p.ev('window.scrollTo(0,0)'); await sleep(1500); await shot('p7-volta-ao-topo');
  const xOverflow = await p.ev('document.documentElement.scrollWidth - innerWidth');
  p.ws.close();
  return { shots, states, fps, logs: p.logs, xOverflow };
}

async function diff(a, b) {
  const p = await open();
  const r = await p.ev(`(async()=>{const ld=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src='data:image/png;base64,'+s});const [A,B]=await Promise.all([ld(${JSON.stringify(a)}),ld(${JSON.stringify(b)})]);const c=document.createElement('canvas');c.width=A.width;c.height=A.height;const x=c.getContext('2d');x.drawImage(A,0,0);const da=x.getImageData(0,0,c.width,c.height).data;x.clearRect(0,0,c.width,c.height);x.drawImage(B,0,0);const db=x.getImageData(0,0,c.width,c.height).data;let n=0,m=0;for(let i=0;i<da.length;i+=4){const d=Math.max(Math.abs(da[i]-db[i]),Math.abs(da[i+1]-db[i+1]),Math.abs(da[i+2]-db[i+2]));if(d){n++;if(d>m)m=d}}return {pixels:n,max:m}})()`);
  p.ws.close(); return r;
}

const report = [];
try {
  for (const [w, h, mob] of [[1440, 900, false], [390, 844, true]]) {
    for (const reduce of [false, true]) {
      const A = await capture(8098, w, h, mob, reduce, 'base');
      const B = await capture(8099, w, h, mob, reduce, 'novo');
      const cmp = {};
      for (const k of Object.keys(A.shots)) if (reduce || k === 'p0-topo' || k === 'p7-volta-ao-topo') cmp[k] = await diff(A.shots[k], B.shots[k]);
      report.push({ width: w, reduce, diffBaseNovo: cmp, estadoNovo: B.states, fps: { base: A.fps, novo: B.fps }, logs: { base: A.logs, novo: B.logs }, xOverflow: { base: A.xOverflow, novo: B.xOverflow } });
    }
  }
} finally { chrome.kill(); srvA.kill(); srvB.kill(); }
writeFileSync(join(OUT, 'relatorio.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
