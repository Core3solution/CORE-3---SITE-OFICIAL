// Protótipo do "mundo atravessando a página" (Fase 1 de design-mundo-scroll). NÃO edita o site: injeta a camada em tempo de execução.
// Mede FPS (rolagem rAF da página inteira, 3 rodadas) e captura 9 posições em 1440 e 390 px, com animações congeladas em t=5s.
// Uso (raiz do repo): node scripts/prototipo-mundo.mjs <base|A|B|C> <pastaSaida> [reduce]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [variant = 'base', OUT, reduceArg] = process.argv.slice(2);
const REDUCE = reduceArg === 'reduce';
const PORT = 8097, DBG = 9348;
mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const srv = spawn('python', ['-m', 'http.server', String(PORT), '--directory', 'site'], { stdio: 'ignore' });
const prof = join(tmpdir(), 'c3', 'prof3-' + variant + (REDUCE ? 'r' : '')); rmSync(prof, { recursive: true, force: true });
const chrome = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
async function getJSON(u) { for (let i = 0; i < 60; i++) { try { return await (await fetch(u)).json(); } catch { await sleep(200); } } throw new Error('sem resposta'); }

const INJECT = `(${function (variant) {
  const img = document.querySelector('#inicio img[src*="hero-horizon"]');
  if (!img || variant === 'base') return 'base';
  const mobile = innerWidth < 820, H = innerHeight;
  // ---- camadas: fundos das seções escuras para trás do mundo ----
  const css = [];
  for (const id of ['problemas', 'operacao', 'diagnostico', 'contato']) {
    const s = document.getElementById(id); const bg = s.style.background;
    css.push(`#${id}::before{content:"";position:absolute;inset:0;z-index:-2;pointer-events:none;background:${bg}}`);
    s.style.background = 'transparent'; s.style.isolation = 'auto';
    if (getComputedStyle(s).position === 'static') s.style.position = 'relative';
  }
  const st = document.createElement('style'); st.textContent = css.join('\n'); document.head.appendChild(st);
  const hero = document.getElementById('inicio'); hero.style.background = 'transparent'; // body já é #000
  const deco = hero.querySelector(':scope > div[aria-hidden]');
  // brilho e grade do hero ficam atrás do mundo (eram pintados antes dele na ordem da árvore)
  for (const d of deco.querySelectorAll(':scope > div')) if (d !== img.nextElementSibling) d.style.zIndex = '-2';
  let trav = null;
  if (mobile) { // a img do mobile vive dentro do bloco de conteúdo (z-index:2, contexto isolado): fica intocada; um viajante separado assume depois do destaque
    trav = img.cloneNode(); trav.removeAttribute('fetchpriority'); trav.setAttribute('data-world-travel', ''); trav.style.visibility = 'hidden'; deco.appendChild(trav);
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return 'reduce: parado';
  // ---- handoff: posição de repouso medida; vira fixed ao passar do ponto de destaque ----
  const r0 = img.getBoundingClientRect();
  const docTop = r0.top + scrollY, imgH = r0.height, imgW = r0.width, left = r0.left;
  const detachY = mobile ? Math.max(0, docTop - (H - imgH)) : 0; // mobile: quando a imagem fica inteira dentro da tela, encostada embaixo
  const restTop = docTop - detachY;                               // top fixo no instante do destaque
  const sec = id => document.getElementById(id);
  const top = id => sec(id).getBoundingClientRect().top + scrollY;
  const cl = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
  const base = img.style.cssText; let travel = false;
  const upd = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - H;
    const fixedCss = `;position:fixed;left:${left}px;top:${restTop}px;bottom:auto;width:${imgW}px;height:auto;z-index:-1;transform:none;visibility:visible;`;
    if (y <= detachY) { if (travel) { travel = false; if (trav) { trav.style.visibility = 'hidden'; img.style.visibility = ''; } else img.style.cssText = base; } return; }
    if (!travel) { travel = true; if (trav) { trav.style.cssText = base + fixedCss; img.style.visibility = 'hidden'; const a = img.getAnimations()[0], b = trav.getAnimations()[0]; if (a && b) b.currentTime = a.currentTime; } else img.style.cssText = base + fixedCss; }
    const el = trav || img;
    const p = (y - detachY) / Math.max(1, max - detachY);
    let ty = 0, op = 1;
    if (variant === 'A') ty = p * H * 0.5;
    if (variant === 'B') {
      ty = p * H * 0.15;
      const mid = y + H / 2; let o = 0;
      for (const [id, v] of [['inicio', 1], ['problemas', 0.85], ['operacao', 0.7], ['diagnostico', 0.55]]) { const t = top(id), b = t + sec(id).offsetHeight; o = Math.max(o, Math.min(cl(mid, t - H * 0.35, t + H * 0.15), 1 - cl(mid, b - H * 0.15, b + H * 0.35)) * v); }
      op = o;
    }
    if (variant === 'C') {
      const f = top('contato'), span = Math.min(H * 0.9, sec('contato').offsetHeight);
      ty = p * H * 0.12 + cl(y + H, f, f + span) * H * 0.45; // deriva lenta + "pôr do sol" quando o rodapé chega
    }
    el.style.transform = `translate3d(0,${ty.toFixed(1)}px,0)`; el.style.opacity = op.toFixed(3);
  };
  let tick = false; addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; upd(); }); } }, { passive: true });
  upd();
  return JSON.stringify({ docTop, imgH, imgW, left, detachY, restTop, mobile });
}})(${JSON.stringify(variant)})`;

const FPS = `(async()=>{const max=document.documentElement.scrollHeight-innerHeight;window.scrollTo(0,0);await new Promise(r=>setTimeout(r,400));const d=[],slow=[];let y=0,last=performance.now();await new Promise(res=>{const f=t=>{const dt=t-last;last=t;d.push(dt);if(dt>34)slow.push([Math.round(y),Math.round(dt)]);y+=1.4*dt;window.scrollTo(0,y);if(y<max)requestAnimationFrame(f);else res()};requestAnimationFrame(t=>{last=t;requestAnimationFrame(f)})});d.sort((a,b)=>a-b);const n=d.length,sum=d.reduce((a,b)=>a+b,0);return{frames:n,fpsMedio:+(1000*n/sum).toFixed(1),fpsP1:+(1000/d[Math.floor(n*0.99)]).toFixed(1),fpsMin:+(1000/d[n-1]).toFixed(1),piorFrameMs:+d[n-1].toFixed(1),acima20ms:d.filter(x=>x>20).length,acima34ms:d.filter(x=>x>34).length,lentos:slow}})()`;

async function run(width, height, mobile) {
  await getJSON(`http://127.0.0.1:${DBG}/json/version`);
  const t = await (await fetch(`http://127.0.0.1:${DBG}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const cb = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && cb.has(m.id)) { const { res, rej } = cb.get(m.id); cb.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
  const send = (method, params = {}) => { const i = ++id; ws.send(JSON.stringify({ id: i, method, params })); return new Promise((res, rej) => cb.set(i, { res, rej })); };
  const ev = async x => { const r = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  for (const d of ['Runtime', 'Page']) await send(d + '.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  if (REDUCE) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  await sleep(4000);
  const inj = await ev(INJECT);
  await sleep(600);
  const shot = async name => { const s = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(OUT, `${variant}${REDUCE ? '-reduce' : ''}-${width}-${name}.png`), Buffer.from(s.data, 'base64')); };
  const res = { variant, width, reduce: REDUCE, inj };
  if (!REDUCE) { res.fps = []; for (let i = 0; i < 3; i++) res.fps.push(await ev(FPS)); await ev('window.scrollTo(0,0)'); await sleep(1500); }
  const FREEZE = "document.getAnimations().forEach(a=>{try{a.currentTime=5000;a.pause()}catch(e){}});document.getAnimations().length";
  res.anims = await ev(FREEZE); await sleep(300);
  await shot('p0-topo');
  const pos = await ev(`(()=>{const t=id=>Math.round(document.getElementById(id).getBoundingClientRect().top+scrollY);const H=innerHeight;return {'p1-saindo-do-hero':Math.round(H*0.55),'p2-problemas':t('problemas')+Math.round(H*0.3),'p3-borda-solucoes':t('solucoes')-Math.round(H*0.5),'p4-operacao':t('operacao')+Math.round(H*0.1),'p5-clara':t('diagnostico')+Math.round(H*0.1),'p6-por-do-sol':t('contato')-Math.round(H*0.55),'p7-rodape':document.documentElement.scrollHeight}})()`);
  res.pos = pos;
  for (const [k, y] of Object.entries(pos)) { await ev(`window.scrollTo(0,${y})`); await sleep(1300); await ev(FREEZE); await shot(k); }
  await ev('window.scrollTo(0,0)'); await sleep(1500); await ev(FREEZE); await shot('p8-volta-ao-topo');
  ws.close();
  return res;
}

const out = [];
try { out.push(await run(1440, 900, false)); out.push(await run(390, 844, true)); }
finally { chrome.kill(); srv.kill(); }
writeFileSync(join(OUT, `${variant}${REDUCE ? '-reduce' : ''}.json`), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 1));
