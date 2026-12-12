// Menu, FAQ e rodapé do celular (prancha design/referencias-mobile/07-faq-rodape-menu.html): mede e fotografa.
//   CHECK=scripts/checks/fim-cel.mjs node design/rascunhos-r2/par.mjs fim 360,390,412x915
// Menu: camada de tela cheia abaixo do cabeçalho, página travada, foco no 1º link, Tab preso, Esc devolve o foco, link fecha e leva à seção.
// FAQ: tudo fechado no início, linhas de 64 px, abrir a 2 e depois a 3 deixa a 3 no lugar. Rodapé: 4 grupos fechados, Soluções com os 4
// serviços (cada um abre o seu), um só "Dúvidas", links de 44 px, ícones de 48 px. Em tudo: texto < 14 px (fora caixa alta de 12), alvos < 44 px.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export default async (p, { width, sleep }) => {
  if (width >= 820) return null;
  const lbl = process.argv.find(a => /\//.test(a) && !/[\\:]/.test(a)) || String(width);
  const dir = join(tmpdir(), 'core3-medicoes', lbl);
  const H = await p.eval('innerHeight');
  await p.send('Emulation.setDeviceMetricsOverride', { width, height: H, deviceScaleFactor: 2, mobile: true });
  const ev = js => p.eval(js);
  const tecla = async (key, shift) => { const c = { Tab: 9, Escape: 27 }[key]; await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode: c, modifiers: shift ? 8 : 0 }); await p.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode: c, modifiers: shift ? 8 : 0 }); await sleep(80); };
  const PEQ = sel => `(() => { const vw = document.documentElement.clientWidth, raiz = document.querySelector(${JSON.stringify(sel)}); if (!raiz) return ['sem ' + ${JSON.stringify(sel)}];
    const vis = e => { for (let a = e; a && a !== document.body; a = a.parentElement) { const c = getComputedStyle(a); if (c.display === 'none' || c.visibility === 'hidden') return false; } return true; };
    const peq = [...raiz.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()) && vis(e) && !e.closest('.c3-sr')).filter(e => { const c = getComputedStyle(e), fs = parseFloat(c.fontSize); return fs < 14 && !(fs >= 12 && c.textTransform === 'uppercase'); }).map(e => e.textContent.trim().slice(0, 24) + ' ' + getComputedStyle(e).fontSize);
    const alv = [...raiz.querySelectorAll('a,button,summary')].filter(vis).map(e => { const r = e.getBoundingClientRect(); return [(e.textContent.trim() || e.getAttribute('aria-label') || '').slice(0, 22), Math.round(r.width), Math.round(r.height)]; }).filter(a => a[1] && (a[1] < 44 || a[2] < 44));
    return { peq, alv, estouro: document.documentElement.scrollWidth - vw }; })()`;
  const out = {};
  const foto = async (nome, clip) => { await ev(`document.querySelector('header').style.visibility='${clip ? 'hidden' : ''}'`); const s = await p.send('Page.captureScreenshot', clip ? { format: 'png', captureBeyondViewport: true, clip: { ...clip, scale: 1 } } : { format: 'png' }); writeFileSync(join(dir, nome + '.png'), Buffer.from(s.data, 'base64')); await ev(`document.querySelector('header').style.visibility=''`); };
  const secClip = id => ev(`(() => { const h = document.getElementById('${id}').getBoundingClientRect(); return { x: 0, y: h.top + scrollY, width: document.documentElement.clientWidth, height: h.height }; })()`);
  const rolar = y => ev(`(() => { const h = document.documentElement; h.style.scrollBehavior = 'auto'; window.scrollTo(0, ${y}); h.style.scrollBehavior = ''; })()`);

  /* 1. menu */
  await rolar(1200); await sleep(400);
  const sy0 = await ev('Math.round(scrollY)');
  await ev(`document.querySelector('header button[aria-expanded]').click()`); await sleep(450);
  out.menu = await ev(`(() => { const n = document.getElementById('menu-movel'); if (!n) return { erro: 'sem menu' }; const r = n.getBoundingClientRect(), pe = n.querySelector('.c3-mn-pe').getBoundingClientRect();
    const links = [...n.querySelectorAll('.c3-mn-link')].map(a => Math.round(a.getBoundingClientRect().height));
    return { topo: Math.round(r.top), altura: Math.round(r.height), H: innerHeight, travada: getComputedStyle(document.documentElement).overflow, foco: document.activeElement && document.activeElement.textContent.trim(),
      linkMinH: Math.min(...links), nLinks: links.length, peBase: Math.round(pe.bottom), peTopo: Math.round(pe.top), ultimoLink: Math.round(n.querySelectorAll('.c3-mn-link')[links.length - 1].getBoundingClientRect().bottom),
      atual: [...n.querySelectorAll('[aria-current="true"]')].map(a => a.textContent.trim()).join(','), cobre: document.elementFromPoint(innerWidth / 2, innerHeight / 2).closest('#menu-movel') !== null }; })()`);
  out.menu.medidas = await ev(PEQ('#menu-movel'));
  await foto('fim-menu');
  /* Tab preso: do último item volta ao botão do menu; Shift+Tab do botão vai ao último */
  await ev(`[...document.querySelectorAll('#menu-movel a, #menu-movel button')].pop().focus()`); await tecla('Tab');
  out.menu.tabVolta = await ev(`document.activeElement.matches('header button[aria-expanded]')`);
  await tecla('Tab', true); out.menu.shiftTab = await ev(`document.activeElement === [...document.querySelectorAll('#menu-movel a, #menu-movel button')].pop()`);
  await tecla('Escape'); await sleep(300);
  out.menu.esc = await ev(`({ fechado: !document.getElementById('menu-movel'), foco: document.activeElement.matches('header button[aria-expanded]'), solta: getComputedStyle(document.documentElement).overflow, rolagem: Math.round(scrollY) })`);
  out.menu.esc.mesmoPonto = out.menu.esc.rolagem === sy0;
  /* link "Dúvidas" fecha e leva ao FAQ */
  await ev(`document.querySelector('header button[aria-expanded]').click()`); await sleep(400);
  await ev(`[...document.querySelectorAll('#menu-movel a')].find(a => a.getAttribute('href') === '#faq').click()`); await sleep(1500);
  out.menu.link = await ev(`({ fechado: !document.getElementById('menu-movel'), solta: getComputedStyle(document.documentElement).overflow, faqTopo: Math.round(document.getElementById('faq').getBoundingClientRect().top) })`);

  /* 2. FAQ */
  out.faq = await ev(`(() => { const q = [...document.querySelectorAll('#faq .c3-fq-q')]; return { abertas: q.filter(b => b.getAttribute('aria-expanded') === 'true').length, minH: Math.min(...q.map(b => Math.round(b.getBoundingClientRect().height))), sinalTexto: getComputedStyle(document.querySelector('#faq .c3-fq-sinal')).fontSize }; })()`);
  await rolar(await ev(`Math.round(document.getElementById('faq').getBoundingClientRect().top + scrollY - 64)`)); await sleep(300);
  await ev(`document.querySelectorAll('#faq .c3-fq-q')[1].click()`); await sleep(400);
  const t3 = await ev(`Math.round(document.querySelectorAll('#faq .c3-fq-q')[2].getBoundingClientRect().top)`);
  await ev(`document.querySelectorAll('#faq .c3-fq-q')[2].click()`); await sleep(400);
  out.faq.terceiraNoLugar = (await ev(`Math.round(document.querySelectorAll('#faq .c3-fq-q')[2].getBoundingClientRect().top)`)) - t3;
  out.faq.abertaAgora = await ev(`[...document.querySelectorAll('#faq .c3-fq-q')].findIndex(b => b.getAttribute('aria-expanded') === 'true') + 1`);
  out.faq.medidas = await ev(PEQ('#faq'));
  await ev(`document.querySelectorAll('#faq .c3-fq-q')[1].click()`); await sleep(400);
  out.faq.secH = await ev(`document.getElementById('faq').offsetHeight`);

  /* 3. rodapé */
  out.rodape = await ev(`(() => { const f = document.getElementById('contato'), g = [...f.querySelectorAll('.c3-ftm-g')];
    return { desk: [...f.querySelectorAll('.c3-ft-desk')].map(e => getComputedStyle(e).display).join(','), grupos: g.map(d => d.querySelector('summary').textContent.trim()), abertos: g.filter(d => d.open).length,
      solucoes: [...g[0].querySelectorAll('a')].map(a => a.textContent.trim() + ' ' + a.getAttribute('href')), duvidas: [...f.querySelectorAll('.c3-ftm a')].filter(a => a.textContent.trim() === 'Dúvidas').length,
      redes: [...f.querySelectorAll('.c3-ftm-redes a')].map(a => a.getAttribute('aria-label') + ' ' + Math.round(a.getBoundingClientRect().width)) }; })()`);
  await ev(`document.querySelectorAll('#contato .c3-ftm-g')[0].querySelector('summary').click()`); await sleep(300);
  await rolar(await ev(`Math.round(document.getElementById('contato').getBoundingClientRect().top + scrollY - 200)`)); await sleep(600); /* a rolagem refaz o template: o grupo continua aberto? */
  out.rodape.continuaAberto = await ev(`document.querySelectorAll('#contato .c3-ftm-g')[0].open`);
  out.rodape.linkMinH = await ev(`Math.min(...[...document.querySelectorAll('#contato .c3-ftm-g')[0].querySelectorAll('a')].map(a => Math.round(a.getBoundingClientRect().height)))`);
  out.rodape.medidas = await ev(PEQ('#contato'));
  out.rodape.secH = await ev(`document.getElementById('contato').offsetHeight`);
  /* link "Gestão empresarial" abre o serviço em Soluções */
  await ev(`[...document.querySelectorAll('#contato .c3-ftm-g a')].find(a => a.getAttribute('href') === '#sol-gestao').click()`); await sleep(1500);
  out.rodape.linkGestao = await ev(`(() => { const b = document.getElementById('solm-3'); return { topo: Math.round(b.getBoundingClientRect().top), aberto: (document.querySelector('#solm-3 [aria-expanded]') || {}).getAttribute && document.querySelector('#solm-3 [aria-expanded]').getAttribute('aria-expanded') }; })()`);
  /* prints por último (o print além da tela redimensiona a janela e corta a rolagem suave em andamento) */
  await rolar(0); await sleep(300); await ev(`document.querySelectorAll('#contato .c3-ftm-g')[0].open = true`); await sleep(200);
  await foto('fim-faq', await secClip('faq'));
  await foto('fim-rodape', await secClip('contato'));
  return out;
};
