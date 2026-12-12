// Soluções B do celular (prancha design/referencias-mobile/03-solucoes.html, quadro B): mede e fotografa.
//   CHECK=scripts/checks/sol-b-cel.mjs node design/rascunhos-r2/par.mjs sol-b 360,390,412x915
// Mede a seção fechada e com cada exemplo aberto (um por vez): altura em telas, texto < 14 px (fora caixa alta de 12),
// alvos < 44 px, estouro lateral; troca de tipo de site (imagem muda), módulo de Gestão (painel muda), "Simular de novo";
// prints DPR 2 da seção fechada e de cada exemplo aberto (cabeçalho fixo escondido só no print).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

export default async (p, { width, sleep }) => {
  if (width >= 820) return null;
  const lbl = process.argv.find(a => /\//.test(a) && !/[\\:]/.test(a)) || String(width);
  const dir = join(tmpdir(), 'core3-medicoes', lbl);
  const H = await p.eval('innerHeight');
  await p.send('Emulation.setDeviceMetricsOverride', { width, height: H, deviceScaleFactor: 2, mobile: true });
  const med = () => p.eval(`(() => { const vw = document.documentElement.clientWidth, sec = document.getElementById('solucoes'), sm = sec.querySelector('.c3-sm');
    if (!sm) return { erro: 'sem bloco' };
    const pequenos = [...sm.querySelectorAll('*')].filter(e => { if (![...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) return false; if (e.closest('.c3-sr,[hidden]')) return false; const cs = getComputedStyle(e); const fs = parseFloat(cs.fontSize); return fs < 14 && !(fs >= 12 && cs.textTransform === 'uppercase'); }).map(e => e.textContent.trim().slice(0, 30) + ' ' + getComputedStyle(e).fontSize);
    const alvos = [...sm.querySelectorAll('button')].filter(b => { if (b.closest('[hidden]')) return false; const r = b.getBoundingClientRect(); return r.width && (r.height < 44 || r.width < 44); }).map(b => b.textContent.trim().slice(0, 24) + ' ' + Math.round(b.getBoundingClientRect().height));
    const desde = [...sec.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > vw + 0.5 || r.left < -0.5) && !e.closest('.c3-so-corpo,[data-hs-abas]'); }).map(e => e.localName + '.' + (e.className || '').toString().split(' ')[0]);
    return { secH: Math.round(sec.offsetHeight), telas: +(sec.offsetHeight / 844).toFixed(2), pequenos, alvos, fora: desde.slice(0, 6), estouro: document.documentElement.scrollWidth - vw,
      abertos: [...sm.querySelectorAll('.c3-sm-ver')].map(b => b.getAttribute('aria-expanded') === 'true' ? 1 : 0).join('') }; })()`);
  const foto = async nome => {
    await p.eval(`document.querySelector('header').style.visibility='hidden'`);
    const r = await p.eval(`(() => { const h = document.getElementById('solucoes').getBoundingClientRect(); return { x: 0, y: h.top + scrollY, width: document.documentElement.clientWidth, height: h.height }; })()`);
    const s = await p.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...r, scale: 1 } }); writeFileSync(join(dir, `solucoes-${nome}.png`), Buffer.from(s.data, 'base64'));
    await p.eval(`document.querySelector('header').style.visibility=''`);
  };
  const ver = i => p.eval(`document.querySelectorAll('.c3-sm-ver')[${i}].click()`);
  const out = {};
  await p.eval(`window.scrollTo(0, document.getElementById('solucoes').getBoundingClientRect().top + scrollY - 64)`); await sleep(500);
  out.fechada = await med();
  await foto('fechada');
  const nomes = ['sites', 'anuncios', 'atendimento', 'gestao'];
  for (let i = 0; i < 4; i++) {
    await ver(i); await sleep(500);
    await p.eval(`document.getElementById('solm-${i}').scrollIntoView()`); await sleep(900); // imagens lazy
    out[nomes[i]] = await med();
    await foto(nomes[i]);
    if (i === 0) { // tipo de site: troca a captura
      const a = await p.eval(`document.querySelector('.c3-sm-rec-site img').getAttribute('src')`);
      await p.eval(`document.querySelectorAll('.c3-sm-chip')[2].click()`); await sleep(300);
      out.tipoSite = { antes: a, depois: await p.eval(`document.querySelector('.c3-sm-rec-site img').getAttribute('src')`), leg: await p.eval(`document.querySelector('.c3-sm-leg').textContent.trim().slice(0, 40)`), pressed: await p.eval(`[...document.querySelectorAll('#solm-ex-0 .c3-sm-chip')].map(b => b.getAttribute('aria-pressed')).join(',')`) };
      await p.eval(`document.querySelectorAll('.c3-sm-chip')[0].click()`); await sleep(200);
    }
    if (i === 2) { // começa no estado final; "Simular de novo" refaz
      out.atendInicio = await p.eval(`[...document.querySelectorAll('#solm-ex-2 [data-on]')].map(e => e.dataset.on === 'true' ? 1 : 0).join('')`);
      const temSim = await p.eval(`!!document.querySelector('.c3-sm-sim')`);
      if (temSim) { await p.eval(`document.querySelector('.c3-sm-sim').click()`); await sleep(100);
        out.atendSim = { logo: await p.eval(`[...document.querySelectorAll('#solm-ex-2 [data-on]')].map(e => e.dataset.on === 'true' ? 1 : 0).join('')`), rotulo: await p.eval(`document.querySelector('.c3-sm-sim').textContent.trim()`) };
        await sleep(3000); out.atendSim.fim = await p.eval(`[...document.querySelectorAll('#solm-ex-2 [data-on]')].map(e => e.dataset.on === 'true' ? 1 : 0).join('') + ' ' + document.querySelector('.c3-sm-sim').textContent.trim()`); }
      else out.atendSim = 'sem botão (movimento reduzido)';
    }
    if (i === 3) { // módulo Resultados
      await p.eval(`document.querySelectorAll('#solm-ex-3 .c3-sm-chip')[5].click()`); await sleep(300);
      out.gestaoResultados = { titulo: await p.eval(`document.querySelector('.c3-sm-mtit p').textContent`), barras: await p.eval(`document.querySelectorAll('.c3-sm-barras i').length`), ...(await med()) };
      await foto('gestao-resultados');
      await p.eval(`document.querySelectorAll('#solm-ex-3 .c3-sm-chip')[0].click()`); await sleep(200);
    }
    await ver(i); await sleep(300);
  }
  out.depois = (await med()).abertos;
  return out;
};
