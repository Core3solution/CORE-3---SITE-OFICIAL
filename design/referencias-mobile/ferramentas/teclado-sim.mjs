// Simula o teclado do iOS numa página (padrão: a prancha 09-clara-teclado.html) no Chrome via CDP, sem dependências.
// Uso: node design/referencias-mobile/ferramentas/teclado-sim.mjs [pagina.html] [pastaDePrints] [porta]
// Como o iOS faz: o teclado não muda a janela (innerHeight fica igual); só a área visível (window.visualViewport) encolhe
// e pode deslizar para baixo (offsetTop > 0) quando o Safari rola até o campo. O Chrome sem tela não tem teclado, então
// este script troca window.visualViewport por um objeto falso antes da página carregar e muda altura e offsetTop à mão.
// Para cada estado mede: folha = área visível, pergunta inteira à vista, campo em foco (com o rótulo) entre a pergunta e o
// rodapé, "← Voltar" e "Enviar solicitação" dentro da área visível, cabeçalho compacto, uma só área de rolagem e a página
// travada por trás. Os prints mostram só o que aparece na tela (a área visível) com um teclado cinza desenhado embaixo.
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
const [arqArg, prints, dbgArg] = process.argv.slice(2);
const arq = arqArg || 'design/referencias-mobile/09-clara-teclado.html';
const DBG = +(dbgArg || 9320 + Math.floor(Math.random() * 300));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const prof = join(tmpdir(), 'core3-teclado-' + DBG); rmSync(prof, { recursive: true, force: true });
const chrome = spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
async function getJSON(u) { for (let i = 0; i < 60; i++) { try { return await (await fetch(u)).json(); } catch { await sleep(200); } } throw new Error('Chrome não respondeu'); }
let id = 0; const cb = new Map();
const send = (ws, method, params = {}) => { const i = ++id; ws.send(JSON.stringify({ id: i, method, params })); return new Promise((res, rej) => cb.set(i, { res, rej })); };

// visualViewport falso: EventTarget com width/height/offsetTop/scale; window.__teclado(h, top) abre, fecha ou desliza
const FALSO = `(()=>{const vv=new EventTarget();let h=innerHeight,top=0;
  Object.defineProperties(vv,{width:{get:()=>innerWidth},height:{get:()=>h},offsetTop:{get:()=>top},offsetLeft:{get:()=>0},pageTop:{get:()=>scrollY+top},pageLeft:{get:()=>scrollX},scale:{get:()=>1}});
  Object.defineProperty(window,'visualViewport',{configurable:true,get:()=>vv});
  window.__teclado=(nh,nt)=>{h=nh==null?innerHeight:nh;top=nt||0;vv.dispatchEvent(new Event('resize'));vv.dispatchEvent(new Event('scroll'))};})()`;

// mede o estado atual (coordenadas da tela: a área visível começa em offsetTop)
const MEDE = `(()=>{const vv=visualViewport,T=vv.offsetTop,H=vv.height,r=e=>{const b=e.getBoundingClientRect();return {t:Math.round(b.top-T),b:Math.round(b.bottom-T)}};
  const f=document.getElementById('folha'),c=document.getElementById('corpo'),q=document.getElementById('q'),ff=document.querySelector('.ff');
  const fr=f.getBoundingClientRect(),cr=r(c),qr=r(q),fr2=r(ff),el=document.activeElement,foco=el&&el.tagName==='INPUT'?el:null;
  const out={vv:{h:Math.round(H),top:Math.round(T)},janela:innerHeight,teclado:f.dataset.teclado,
    folha:{top:Math.round(fr.top),h:Math.round(fr.height),okTop:Math.abs(fr.top-T)<1.5,okH:Math.abs(fr.height-H)<1.5},
    pergunta:{...qr,texto:q.textContent.trim(),inteira:(()=>{const g=document.createRange();g.selectNodeContents(q);const tb=g.getBoundingClientRect(),qb=q.getBoundingClientRect();return tb.top>=qb.top-1&&tb.bottom<=qb.bottom+1})()&&qr.t>=cr.t-1&&qr.b<=cr.b+1&&qr.t>=0},
    rodape:{...fr2,dentro:fr2.t>=0&&fr2.b<=Math.round(H)+1},
    botoes:[...ff.querySelectorAll('button')].map(b=>{const x=r(b);return {txt:b.textContent.trim(),...x,dentro:x.t>=0&&x.b<=Math.round(H)+1}}),
    cabecalho:Math.round(document.querySelector('.fh').getBoundingClientRect().height+document.querySelector('.prog').getBoundingClientRect().height)};
  if(foco){const lab=foco.closest('label'),lr=r(lab.firstChild.nodeType===3?lab:foco),ir=r(foco);
    const er=document.getElementById('erro-nome'),comErro=foco.id==='nome'&&!er.hidden;const xr=comErro?r(er):null;
    out.foco={nome:foco.name,campo:ir,rotulo:lr.t,abaixoDaPergunta:lr.t>=qr.b-1,acimaDoRodape:(xr?xr.b:ir.b)<=fr2.t+1,erro:xr?{...xr,visivel:xr.t>=qr.b-1&&xr.b<=fr2.t+1,texto:er.textContent.trim()}:null}}
  const rol=[];for(const e of document.querySelectorAll('*')){const s=getComputedStyle(e);if(/(auto|scroll)/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+2)rol.push((e.id||e.className||e.tagName)+'')}
  out.rolagem={areas:rol,pagina:document.documentElement.scrollHeight<=innerHeight+1&&getComputedStyle(document.body).position==='fixed'};
  out.ok=out.folha.okTop&&out.folha.okH&&out.pergunta.inteira&&out.rodape.dentro&&out.botoes.every(b=>b.dentro)&&(!out.foco||(out.foco.abaixoDaPergunta&&out.foco.acimaDoRodape&&(!out.foco.erro||out.foco.erro.visivel)))&&out.rolagem.areas.length<=1&&out.rolagem.pagina&&(H<innerHeight-120?out.teclado==='sim':out.teclado==='nao');
  return out})()`;

// [largura, janela (área de layout com as barras do navegador), área visível com o teclado aberto]
const APARELHOS = [[390, 797, 497, 'iPhone 14/15 (390)'], [360, 720, 400, 'Android pequeno (360)'], [412, 839, 500, 'Android grande (412)']];
const ESTADOS = W => [
  { n: 'fechado', txt: 'Teclado fechado', vv: null, top: 0, acao: `document.activeElement.blur()` },
  { n: 'nome', txt: 'Foco em "Seu nome"', vv: W[2], top: 0, acao: `document.getElementById('nome').focus()` },
  { n: 'erro', txt: 'Enviar sem nome: erro com o teclado aberto', vv: W[2], top: 0, acao: `document.getElementById('enviar').click()` },
  { n: 'telefone', txt: 'Foco em "WhatsApp ou telefone"', vv: W[2], top: 0, acao: `document.querySelector('[name=telefone]').focus()` },
  { n: 'email-pan', txt: 'Foco em "E-mail" com o Safari deslizando a tela (offsetTop 100)', vv: W[2], top: 100, acao: `document.querySelector('[name=email]').focus()` },
  { n: 'pior', txt: 'Pior caso: área visível de 380 px (barra de preenchimento automático)', vv: W[0] === 390 ? 380 : null, top: 0, acao: `document.querySelector('[name=email]').focus()` },
].filter(e => e.n !== 'pior' || e.vv);

try {
  await getJSON(`http://127.0.0.1:${DBG}/json/version`);
  const t = await (await fetch(`http://127.0.0.1:${DBG}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && cb.has(m.id)) { const { res, rej } = cb.get(m.id); cb.delete(m.id); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
  const ev = async x => { const r = await send(ws, 'Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + JSON.stringify(r.exceptionDetails.exception && r.exceptionDetails.exception.description)); return r.result.value; };
  await send(ws, 'Page.enable'); await send(ws, 'Runtime.enable');
  await send(ws, 'Emulation.setFocusEmulationEnabled', { enabled: true }); // sem isso o Chrome sem tela não pinta o foco
  await send(ws, 'Page.addScriptToEvaluateOnNewDocument', { source: FALSO });
  const saida = [], quadros = [];
  for (const A of APARELHOS) {
    const [W, J] = A;
    await send(ws, 'Emulation.setDeviceMetricsOverride', { width: W, height: J, deviceScaleFactor: 2, mobile: true });
    await send(ws, 'Emulation.setTouchEmulationEnabled', { enabled: true });
    await send(ws, 'Page.navigate', { url: pathToFileURL(resolve(arq)).href });
    await sleep(1800); await ev('document.fonts && document.fonts.ready.then(()=>1)');
    await ev(`window.scrollTo(0,300);window.__abreClara()`); await sleep(150);
    for (const E of ESTADOS(A)) {
      await ev(`window.__teclado(${E.vv == null ? 'null' : E.vv},${E.top})`);
      await ev(E.acao); await sleep(250);
      const m = await ev(MEDE); m.largura = W; m.estado = E.n; saida.push(m);
      if (prints) {
        const s = await send(ws, 'Page.captureScreenshot', { format: 'png', clip: { x: 0, y: m.vv.top, width: W, height: m.vv.h, scale: 1 } });
        quadros.push({ W, J, vvh: m.vv.h, txt: E.txt, ap: A[3], img: s.data, ok: m.ok });
      }
    }
    const fechou = await ev(`(()=>{document.getElementById('fechar').click();return {sy:Math.round(scrollY),aberta:!document.getElementById('folha').hidden}})()`);
    saida.push({ largura: W, estado: 'fechar-folha', voltaAoLugar: fechou.sy === 300, folhaFechada: !fechou.aberta, ok: fechou.sy === 300 && !fechou.aberta });
  }
  if (prints) {
    mkdirSync(prints, { recursive: true });
    // monta os quadros: tela visível + teclado desenhado (altura = janela - área visível)
    const tecl = (W, k) => `<div class="kb" style="width:${W}px;height:${k}px"><div class="ac"><span>‹ ›</span><b>OK</b></div>${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map(l => `<div class="ln">${[...l].map(c => `<i>${c}</i>`).join('')}</div>`).join('')}<div class="ln"><i class="w">123</i><i class="sp">espaço</i><i class="w">seguir</i></div><em>teclado simulado: ${k} px</em></div>`;
    const html = gr => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;padding:24px;background:#E8ECEF;font-family:Inter,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:28px;align-items:flex-start}
      figure{margin:0;display:flex;flex-direction:column;gap:8px}figcaption{font-size:14px;font-weight:600;color:#10161C;max-width:${Math.max(...gr.map(q => q.W))}px;line-height:1.35}figcaption small{display:block;font-weight:500;color:#4A5561}
      .tel{border-radius:22px;overflow:hidden;box-shadow:0 0 0 6px #10161C;background:#000}.tel img{display:block}
      .kb{position:relative;background:#CDD1D6;display:flex;flex-direction:column;gap:9px;padding:0 4px 8px;box-sizing:border-box}.ac{display:flex;justify-content:space-between;align-items:center;height:42px;padding:0 12px;background:#F3F4F6;margin:0 -4px;font-size:15px;color:#2563EB}
      .ln{display:flex;gap:5px;justify-content:center}.ln i{flex:1;max-width:34px;height:40px;border-radius:6px;background:#fff;font-style:normal;display:grid;place-items:center;font-size:17px;color:#111;box-shadow:0 1px 0 #8A9099}.ln i.w{max-width:none;flex:1.6;background:#ADB3BB;font-size:13px}.ln i.sp{max-width:none;flex:5;font-size:13px}
      em{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-size:12px;font-style:normal;color:#4A5561}
      .ok{color:#0F7A3A}.no{color:#B42318}</style></head><body>${gr.map(q => `<figure><figcaption>${q.ap}: ${q.txt}<small>área visível ${q.vvh} px de ${q.J} px · <span class="${q.ok ? 'ok' : 'no'}">${q.ok ? 'passa nas medições' : 'FALHA nas medições'}</span></small></figcaption><div class="tel" style="width:${q.W}px"><img src="data:image/png;base64,${q.img}" width="${q.W}" height="${q.vvh}" alt="">${q.J - q.vvh > 0 ? tecl(q.W, q.J - q.vvh) : ''}</div></figure>`).join('')}</body></html>`;
    const grupos = [['390', quadros.filter(q => q.W === 390)], ['360-412', quadros.filter(q => q.W !== 390 && q.txt !== 'Teclado fechado')]];
    await send(ws, 'Emulation.setDeviceMetricsOverride', { width: 1500, height: 1000, deviceScaleFactor: 1, mobile: false });
    await send(ws, 'Emulation.setTouchEmulationEnabled', { enabled: false });
    for (const [n, gr] of grupos) {
      const f = join(tmpdir(), `core3-teclado-${DBG}-${n}.html`); writeFileSync(f, html(gr));
      await send(ws, 'Page.navigate', { url: pathToFileURL(f).href }); await sleep(900);
      const Wd = await ev('Math.ceil(document.documentElement.scrollWidth)'), Hd = await ev('Math.ceil(document.documentElement.scrollHeight)');
      const s = await send(ws, 'Page.captureScreenshot', { format: 'webp', quality: 84, captureBeyondViewport: true, clip: { x: 0, y: 0, width: Wd, height: Hd, scale: 1 } });
      writeFileSync(join(prints, `09-clara-teclado-${n}.webp`), Buffer.from(s.data, 'base64'));
    }
  }
  console.log(JSON.stringify(saida, null, 1));
  const falhas = saida.filter(s => !s.ok);
  console.log(falhas.length ? `FALHAS: ${falhas.map(f => f.largura + '/' + f.estado).join(', ')}` : `OK: ${saida.length} estados passam`);
  if (falhas.length) process.exitCode = 1;
} catch (e) { console.error(e); process.exitCode = 1; } finally { chrome.kill(); }
