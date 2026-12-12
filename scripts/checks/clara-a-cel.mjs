// CLARA A do celular (prancha design/referencias-mobile/06-clara.html, quadro A, + protótipo 09 com teclado): mede e fotografa.
//   CHECK=scripts/checks/clara-a-cel.mjs node design/rascunhos-r2/par.mjs clara-a 390,360,412x915
// Teclado: o visualViewport é trocado por um falso antes da página carregar (como em design/referencias-mobile/ferramentas/teclado-sim.mjs);
// window.__teclado(altura, offsetTop) abre, fecha ou desliza. O envio é interceptado (fetch falso) para ler os campos do Netlify Forms.
// Saída: result.json (check) e prints DPR 2 em %TEMP%/core3-medicoes/<rotulo>/<largura>/clara-*.png
import { writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const FALSO = `(()=>{const vv=new EventTarget();let h=innerHeight,top=0;
  Object.defineProperties(vv,{width:{get:()=>innerWidth},height:{get:()=>h},offsetTop:{get:()=>top},offsetLeft:{get:()=>0},pageTop:{get:()=>scrollY+top},pageLeft:{get:()=>scrollX},scale:{get:()=>1}});
  Object.defineProperty(window,'visualViewport',{configurable:true,get:()=>vv});
  window.__teclado=(nh,nt)=>{h=nh==null?innerHeight:nh;top=nt||0;vv.dispatchEvent(new Event('resize'));vv.dispatchEvent(new Event('scroll'))};})()`;

export default async (p, { width, sleep }) => {
  if (width >= 820) return null;
  const lbl = process.argv.find(a => /\//.test(a) && !/[\\:]/.test(a)) || String(width);
  const dir = join(tmpdir(), 'core3-medicoes', lbl);
  const falhas = [], ok = (cond, msg) => { if (!cond) falhas.push(msg); return !!cond; };
  await p.send('Emulation.setDeviceMetricsOverride', { width, height: await p.eval('innerHeight'), deviceScaleFactor: 2, mobile: true });
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: FALSO });
  const o = await p.eval('location.origin'); await p.send('Page.navigate', { url: o + '/?clara' }); await sleep(2500);
  await p.eval('window.__teclado(null, 0)'); /* o falso guardou a altura de antes da emulação */
  const H = await p.eval('innerHeight');
  const ev = js => p.eval(js);
  const clique = sel => ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return false; e.click(); return true; })()`);
  const foto = async nome => { const s = await p.send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(dir, `clara-${nome}.png`), Buffer.from(s.data, 'base64')); };
  const tecla = async key => { const k = { Enter: [13, '\r'] }[key]; await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode: k[0], text: k[1] }); await p.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode: k[0] }); };
  const digita = async (sel, txt) => { await ev(`document.querySelector(${JSON.stringify(sel)}).focus()`); await ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.select(); })()`); await p.send('Input.insertText', { text: txt }); await sleep(60); };
  /* medidas comuns da folha: texto < 14 px, alvos < 44 px, rolagem aninhada, estouro */
  const MEDE = `(() => { const f = document.querySelector('.c3-fl'); if (!f) return null; const vw = document.documentElement.clientWidth;
    const fr = f.getBoundingClientRect(), corpo = f.querySelector('.c3-fl-corpo'), ff = f.querySelector('.c3-fl-ff');
    const vis = e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width && r.height && cs.visibility !== 'hidden' && cs.display !== 'none'; };
    const pequenos = [...f.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()) && vis(e)).filter(e => { const cs = getComputedStyle(e), fs = parseFloat(cs.fontSize); return fs < 14 && !(fs >= 12 && cs.textTransform === 'uppercase'); }).map(e => e.textContent.trim().slice(0, 30));
    const alvos = [...f.querySelectorAll('button,a,input,summary')].filter(vis).map(e => { const r = e.getBoundingClientRect(); return { t: (e.textContent || e.name || e.type).trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) }; }).filter(a => a.h < 44 || a.w < 44);
    const rolam = [...f.querySelectorAll('*')].filter(e => { const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 1; }).map(e => e.className);
    const fora = [...f.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return vis(e) && (r.right > vw + 0.5 || r.left < -0.5) && !e.closest('.c3-fl-qfixa'); }).map(e => e.className || e.tagName).slice(0, 5);
    return { folha: [Math.round(fr.top), Math.round(fr.height), Math.round(fr.width)], corpoH: corpo ? corpo.clientHeight : 0, ffTop: ff ? Math.round(ff.getBoundingClientRect().top) : 0, ffBot: ff ? Math.round(ff.getBoundingClientRect().bottom) : 0,
      l2: (f.querySelector('.c3-fl-l2') || {}).textContent, status: (f.querySelector('.c3-fl-l1 em') || {}).textContent, pequenos, alvos, rolam, fora, foco: document.activeElement ? (document.activeElement.id || document.activeElement.name || document.activeElement.className) : '' }; })()`;
  const r = { H };

  /* 1. convite */
  await ev(`(() => { const h = document.documentElement; h.style.scrollBehavior = 'auto'; window.scrollTo(0, document.getElementById('diagnostico').getBoundingClientRect().top + scrollY - 64); h.style.scrollBehavior = ''; })()`); await sleep(600);
  r.convite = await ev(`(() => { const s = document.getElementById('diagnostico'), cv = s.querySelector('.c3-cv'), vw = document.documentElement.clientWidth;
    const desk = s.querySelector('.c3-dg-desk'), btn = cv.querySelector('.c3-cv-btn').getBoundingClientRect(), cs = getComputedStyle(s);
    const pequenos = [...cv.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())).filter(e => { const c = getComputedStyle(e), fs = parseFloat(c.fontSize); return fs < 14 && !(fs >= 12 && c.textTransform === 'uppercase'); }).map(e => e.textContent.trim().slice(0, 30));
    const bordas = [...cv.querySelectorAll('p,h2,ul,ol,button')].map(e => Math.round(e.getBoundingClientRect().left)).filter(x => x !== 20);
    return { secH: s.offsetHeight, telas: +(s.offsetHeight / innerHeight).toFixed(2), topo: parseFloat(cs.paddingTop), base: parseFloat(cs.paddingBottom), deskDisplay: getComputedStyle(desk).display, btnH: Math.round(btn.height), btnW: Math.round(btn.width), pequenos, bordasFora20: bordas, estouro: document.documentElement.scrollWidth - vw }; })()`);
  ok(r.convite.deskDisplay === 'none', 'desktop visível no celular');
  ok(!r.convite.pequenos.length && !r.convite.bordasFora20.length && !r.convite.estouro, 'convite: texto pequeno, borda fora dos 20 px ou estouro');
  if (width === 390) await foto('0-convite');

  /* 2. abre a folha */
  const sy0 = await ev('Math.round(scrollY)');
  await ev(`document.querySelector('.c3-cv-btn').focus({ preventScroll: true })`); await clique('.c3-cv-btn'); /* como no teclado: o botão tem o foco */
  await sleep(120); r.digitando = (await ev(MEDE)).status; /* no celular a CLARA "digita" por ~400 ms */ await sleep(330);
  r.aberta = await ev(`(() => { const f = document.querySelector('.c3-fl'); return { tem: !!f, travada: document.body.classList.contains('c3-travada'), hist: !!(history.state && history.state.c3folha), foco: document.activeElement && document.activeElement.id,
    headerInert: !!document.querySelector('header').closest('[inert]'), cvInert: !!document.querySelector('.c3-cv').closest('[inert]'), z: document.elementFromPoint(innerWidth / 2, innerHeight / 2).closest('.c3-fl') !== null }; })()`);
  ok(r.aberta.tem && r.aberta.travada && r.aberta.hist && r.aberta.foco === 'c3-fl-q' && r.aberta.headerInert && r.aberta.cvInert && r.aberta.z, 'abertura da folha');
  await sleep(1400);
  r.passo1 = await ev(MEDE);
  r.reduz = await ev(`matchMedia('(prefers-reduced-motion: reduce)').matches`); /* com movimento reduzido a CLARA não "digita" */
  ok((r.reduz ? r.digitando === '' : r.digitando === 'digitando…') && r.passo1.status === '', '"digitando…" ao abrir');
  ok(r.passo1.folha[0] === 0 && r.passo1.folha[1] === H, 'folha = área visível');
  if (width === 390) await foto('1-passo1');

  /* 3. passo 1: continuar sem escolher → aviso no rodapé e foco no grupo */
  await clique('.c3-fl-segue'); await sleep(150);
  r.erroP1 = await ev(`(() => ({ aviso: (document.querySelector('.c3-fl-aviso') || {}).textContent || '', foco: document.activeElement.className, segueFoco: !!document.querySelector('.c3-fl-segue') }))()`);
  ok(/Escolha o principal desafio/.test(r.erroP1.aviso) && r.erroP1.foco === 'c3-fl-op', 'erro sem campo no passo 1');
  await ev(`document.querySelectorAll('.c3-fl-op')[0].click()`); await sleep(80);
  ok(!(await ev(`!!document.querySelector('.c3-fl-aviso')`)), 'aviso some ao responder');
  await clique('.c3-fl-segue'); await sleep(1400);
  r.passo2 = await ev(MEDE);
  ok(r.passo2.l2 === 'Passo 2 de 5 · Empresa' && r.passo2.foco === 'c3-fl-q', 'passo 2 e foco na pergunta');
  await ev(`(() => { const g = document.querySelectorAll('[data-grupo="seg"] button'), t = document.querySelectorAll('[data-grupo="size"] button'); g[2].click(); })()`); await sleep(60);
  await ev(`document.querySelectorAll('[data-grupo="size"] button')[2].click()`); await sleep(60);
  await clique('.c3-fl-segue'); await sleep(1400);
  r.passo3 = await ev(MEDE);
  await ev(`document.querySelectorAll('[data-grupo="q1"] button')[0].click()`); await sleep(60);
  await clique('.c3-fl-segue'); await sleep(150);
  r.erroP3 = await ev(`(document.querySelector('.c3-fl-aviso') || {}).textContent || ''`);
  ok(/Responda as duas/.test(r.erroP3), 'erro do passo 3');
  await ev(`document.querySelectorAll('[data-grupo="q2"] button')[0].click()`); await sleep(60);
  await clique('.c3-fl-segue'); await sleep(1400);
  r.passo4 = await ev(MEDE);
  ok(r.passo4.l2 === 'Passo 4 de 5 · Direcionamento', 'passo 4');
  await clique('.c3-fl-segue'); await sleep(1400);
  r.passo5 = await ev(MEDE);
  ok(r.passo5.l2 === 'Passo 5 de 5 · Contato', 'passo 5');

  /* 4. teclado: foco no nome com o teclado aberto (iOS: a janela não muda, só a área visível) */
  const kb = width <= 360 ? 400 : width >= 412 ? 500 : 497; /* alturas da área visível com o teclado (prancha 09) */
  await ev(`document.querySelector('.c3-fl input[name="nome"]').focus()`); await ev(`window.__teclado(${kb}, 0)`); await sleep(300);
  const ROT = `(() => { const c = document.querySelector('.c3-fl-corpo'), q = c.querySelector('.c3-fl-qfixa'), el = document.activeElement, lab = el.closest('label') || el;
    const qb = q.getBoundingClientRect().bottom + 14, lr = lab.getBoundingClientRect(), cr = c.getBoundingClientRect(), ff = document.querySelector('.c3-fl-ff').getBoundingClientRect();
    return { campo: el.name, rotuloTopo: Math.round(lr.top - qb), campoFimAntesDoRodape: Math.round(ff.top - el.getBoundingClientRect().bottom), rodapeFim: Math.round(ff.bottom), tec: document.documentElement.hasAttribute('data-c3-tec') }; })()`;
  r.tecNome = await ev(ROT); r.tecMede = await ev(MEDE);
  ok(r.tecNome.tec && r.tecMede.folha[1] === kb && r.tecNome.rodapeFim <= kb, 'folha com o teclado: altura e rodapé acima do teclado');
  /* Enter anda para o próximo campo */
  await tecla('Enter'); await sleep(250);
  r.enterEmpresa = await ev(`document.activeElement.name`);
  await tecla('Enter'); await sleep(250);
  r.tecTel = await ev(ROT);
  ok(r.enterEmpresa === 'empresa' && r.tecTel.campo === 'telefone', 'Enter anda para o próximo campo');
  ok(r.tecTel.rotuloTopo >= 0 && r.tecTel.campoFimAntesDoRodape >= 0, 'rótulo do telefone inteiro abaixo da pergunta (e o campo acima do rodapé)');
  if (width === 390) await foto('2-teclado-telefone');
  /* máscara do telefone */
  const tel = async t => { await digita('.c3-fl input[name="telefone"]', t); return ev(`document.querySelector('.c3-fl input[name="telefone"]').value`); };
  r.mascara = { colaPais: await tel('+55 11 95944-3337'), autofill: await tel('+5511959443337'), fixo: await tel('1133334444'), zero: await tel('011959443337'), parcial: await tel('119594') };
  await ev(`(() => { const e = document.querySelector('.c3-fl input[name="telefone"]'); e.select(); })()`); await p.send('Input.insertText', { text: '' });
  for (const ch of '11959443337') await p.send('Input.insertText', { text: ch });
  r.mascara.digitado = await ev(`document.querySelector('.c3-fl input[name="telefone"]').value`);
  ok(r.mascara.colaPais === '(11) 95944-3337' && r.mascara.autofill === '(11) 95944-3337' && r.mascara.fixo === '(11) 3333-4444' && r.mascara.zero === '(11) 95944-3337' && r.mascara.digitado === '(11) 95944-3337', 'máscara do telefone');
  r.atributos = await ev(`[...document.querySelectorAll('.c3-fl-campo input')].map(e => [e.name, e.type, e.getAttribute('inputmode') || '', e.getAttribute('enterkeyhint'), e.getAttribute('autocomplete')].join('|'))`);
  ok(r.atributos.join() === 'nome|text||next|name,empresa|text||next|organization,telefone|tel|tel|next|tel,email|email|email|send|email', 'atributos dos campos');
  /* Enter no e-mail (último) envia: sem nome → erro no campo, foco no nome, rótulo inteiro */
  await tecla('Enter'); await sleep(250); /* telefone → e-mail */
  r.focoEmail = await ev('document.activeElement.name');
  await tecla('Enter'); await sleep(300);
  r.erroNome = await ev(`(() => ({ erro: (document.getElementById('c3-fl-e-nome') || {}).textContent || '', inval: document.querySelector('.c3-fl input[name="nome"]').getAttribute('aria-invalid'), foco: document.activeElement.name }))()`);
  r.erroNomeRot = await ev(ROT);
  ok(r.focoEmail === 'email' && /Informe seu nome/.test(r.erroNome.erro) && r.erroNome.inval === 'true' && r.erroNome.foco === 'nome' && r.erroNomeRot.rotuloTopo >= 0, 'Enter no e-mail envia; erro de nome com foco e rótulo inteiro');
  if (width === 390) await foto('3-teclado-erro-nome');
  /* Safari desliza a tela ao focar (offsetTop): a folha acompanha */
  await ev(`window.__teclado(${kb}, 100)`); await sleep(200);
  r.desliza = await ev(MEDE);
  ok(r.desliza.folha[0] === 100, 'folha acompanha o offsetTop');
  await ev(`window.__teclado(${kb}, 0)`);

  /* 5. autorização fora de vista ao enviar: rola até ela e mostra o erro */
  await digita('.c3-fl input[name="nome"]', 'Marina Teste'); await ev(`document.querySelector('.c3-fl-corpo').scrollTop = 0`); await sleep(100);
  await ev(`document.activeElement.blur()`); await ev(`window.__teclado(null, 0)`); await sleep(200);
  await ev(`document.querySelector('.c3-fl-corpo').scrollTop = 0`); await sleep(60);
  r.autAntes = await ev(`(() => { const c = document.querySelector('.c3-fl-corpo'), g = c.querySelector('[data-grupo="consent"]').getBoundingClientRect(), cr = c.getBoundingClientRect(); return { foraDeVista: g.top > cr.bottom - 10 }; })()`);
  await clique('.c3-fl-segue'); await sleep(300);
  r.aut = await ev(`(() => { const c = document.querySelector('.c3-fl-corpo'), g = c.querySelector('[data-grupo="consent"]'), gr = g.getBoundingClientRect(), cr = c.getBoundingClientRect(), e = document.getElementById('c3-fl-e-aut');
    return { erro: e ? e.textContent : '', dentro: gr.top >= cr.top - 1 && gr.bottom <= cr.bottom + 1, foco: document.activeElement.name, inval: g.querySelector('input').getAttribute('aria-invalid') }; })()`);
  ok(/Confirme a autorização/.test(r.aut.erro) && r.aut.dentro && r.aut.foco === 'consentimento', 'autorização: rola até ela e mostra o erro');
  if (width === 390) await foto('4-erro-autorizacao');

  /* 6. envio que falha (servidor local responde 501): aviso + link alternativo */
  await clique('.c3-fl input[name="consentimento"]'); await sleep(80);
  await clique('.c3-fl-segue'); await sleep(1200);
  r.falha = await ev(`(() => ({ aviso: (document.querySelector('.c3-fl-aviso') || {}).textContent || '', alt: (document.querySelector('.c3-fl-alt') || {}).textContent || '', rot: document.querySelector('.c3-fl-segue').textContent }))()`);
  ok(/Não conseguimos enviar/.test(r.falha.aviso) && /Enviar pelo WhatsApp/.test(r.falha.alt), 'falha de envio com link alternativo');
  /* 7. envio que dá certo (fetch falso): campos do Netlify Forms */
  await ev(`window.__post = null; window.__fetch0 = window.fetch; window.fetch = async (u, o) => { window.__post = o && o.body; return { ok: true, status: 200 }; }`);
  await clique('.c3-fl-segue'); await sleep(1600);
  const campos = await ev(`window.__post ? [...new URLSearchParams(window.__post).keys()] : []`);
  const forms = readFileSync(join(process.cwd(), 'site', '__forms.html'), 'utf8'), nomes = [...forms.matchAll(/<(?:input|textarea)[^>]*\sname="([^"]+)"/g)].map(m => m[1]).filter(n => n !== 'diagnostico-clara');
  r.netlify = { enviados: campos.length, faltam: nomes.filter(n => !campos.includes(n)), sobram: campos.filter(n => !nomes.includes(n)) };
  ok(campos.length && !r.netlify.faltam.length && !r.netlify.sobram.length, 'campos do Netlify Forms iguais aos do __forms.html');
  r.fim = await ev(MEDE);
  await clique('.c3-fl-res summary'); await sleep(200);
  r.resumo = await ev(`(() => { const c = document.querySelector('.c3-fl-corpo'), dd = [...c.querySelectorAll('.c3-fl-res dd')], dt = [...c.querySelectorAll('.c3-fl-res dt')], cw = c.clientWidth - 40;
    return { titulo: document.getElementById('c3-fl-q').textContent, linhas: dd.length, ddMin: Math.min(...dd.map(e => Math.round(e.getBoundingClientRect().width))), dtMin: Math.min(...dt.map(e => Math.round(e.getBoundingClientRect().width))), larguraUtil: cw, rolaSoMiolo: c.scrollHeight > c.clientHeight }; })()`);
  ok(r.resumo.titulo === 'Obrigado, Marina.' && r.resumo.linhas === 7 && r.resumo.ddMin >= r.resumo.larguraUtil - 1, 'resumo na folha em largura inteira');
  r.fimMede = await ev(MEDE);
  if (width === 390) { await ev(`document.querySelector('.c3-fl-corpo').scrollTop = 99999`); await sleep(100); await foto('5-fim-resumo'); }

  /* 8. fecha pelo X: volta do histórico, página destrava no mesmo ponto, foco volta ao botão */
  await clique('.c3-fl-x'); await sleep(700);
  r.fechada = await ev(`(() => ({ tem: !!document.querySelector('.c3-fl'), travada: document.body.classList.contains('c3-travada'), y: Math.round(scrollY), foco: document.activeElement.className, inert: document.querySelectorAll('[inert]').length, tec: document.documentElement.hasAttribute('data-c3-tec') }))()`);
  ok(!r.fechada.tem && !r.fechada.travada && Math.abs(r.fechada.y - sy0) <= 1 && r.fechada.foco === 'c3-cv-btn' && !r.fechada.tec, 'fechar pelo X');
  r.sy0 = sy0;
  /* 9. reabre (no fim) e fecha pelo Voltar do aparelho e pelo Esc */
  await clique('.c3-cv-btn'); await sleep(400);
  r.reabreNoFim = await ev(`(document.getElementById('c3-fl-q') || {}).textContent`);
  await ev('history.back()'); await sleep(500);
  r.voltarAparelho = await ev(`!document.querySelector('.c3-fl') && !document.body.classList.contains('c3-travada')`);
  await clique('.c3-cv-btn'); await sleep(400);
  await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await sleep(600);
  r.esc = await ev(`!document.querySelector('.c3-fl') && Math.round(scrollY)`);
  ok(r.reabreNoFim === 'Obrigado, Marina.' && r.voltarAparelho && r.esc !== false, 'reabrir no mesmo ponto, Voltar do aparelho e Esc fecham');

  const medidas = ['passo1', 'passo2', 'passo3', 'passo4', 'passo5', 'tecMede', 'fimMede'].map(k => ({ k, pequenos: r[k].pequenos, alvos: r[k].alvos, rolam: r[k].rolam, fora: r[k].fora }));
  medidas.forEach(m => ok(!m.pequenos.length && !m.alvos.length && !m.fora.length && m.rolam.every(c => /c3-fl-corpo/.test(c)), `medidas ${m.k}: ${JSON.stringify(m)}`));
  r.falhas = falhas;
  writeFileSync(join(dir, 'clara-a.json'), JSON.stringify(r, null, 1));
  return { falhas, convite: r.convite, mascara: r.mascara, netlify: r.netlify, tecTel: r.tecTel, aut: r.aut, resumo: r.resumo, fechada: r.fechada };
};
