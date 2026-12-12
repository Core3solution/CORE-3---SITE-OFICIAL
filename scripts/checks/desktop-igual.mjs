// Retrato de cada elemento da página (posição, tamanho e estilo calculado) para provar que uma mudança do celular
// não mexeu no desktop. Rodar com movimento reduzido (sem animação em andamento) na versão antiga e na nova e comparar:
//   REDUCE=1 SITE=<site antigo> CHECK=scripts/checks/desktop-igual.mjs node design/rascunhos-r2/par.mjs antes 1440,1024
//   REDUCE=1 CHECK=scripts/checks/desktop-igual.mjs node design/rascunhos-r2/par.mjs depois 1440,1024
//   node scripts/checks/desktop-igual.mjs antes depois 1440,1024
// O retrato fica em %TEMP%/core3-medicoes/<rotulo>/<largura>/retrato.json.
import { writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const PROPS = ['display', 'position', 'visibility', 'opacity', 'color', 'background-color', 'background-image', 'font-family', 'font-size', 'font-weight', 'line-height', 'padding', 'margin', 'border', 'border-radius', 'transform', 'z-index', 'overflow', 'gap', 'grid-template-columns', 'flex', 'width', 'height'];

export default async (p, { width, sleep }) => {
  await p.eval('window.scrollTo(0, 0)'); await sleep(600);
  const snap = await p.eval(`(() => { const P = ${JSON.stringify(PROPS)}; const out = [];
    const walk = (el, path) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      out.push([path, el.localName + (el.id ? '#' + el.id : ''), Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height), P.map(k => cs.getPropertyValue(k)).join('|'), el.children.length ? '' : (el.textContent || '').trim().slice(0, 60)]);
      [...el.children].forEach((c, i) => walk(c, path + '/' + i)); };
    walk(document.body, 'body'); return out; })()`);
  const lbl = process.argv.find(a => /\//.test(a) && !/[\\:]/.test(a)) || String(width);
  const file = join(tmpdir(), 'core3-medicoes', lbl, 'retrato.json');
  writeFileSync(file, JSON.stringify(snap));
  return { elementos: snap.length, arquivo: file };
};

// comparação: node scripts/checks/desktop-igual.mjs <rotuloA> <rotuloB> <larguras>
if (process.argv[1] && process.argv[1].endsWith('desktop-igual.mjs')) {
  const [a, b, ws = '1440,1024'] = process.argv.slice(2);
  for (const w of ws.split(',')) {
    const A = JSON.parse(readFileSync(join(tmpdir(), 'core3-medicoes', a, w, 'retrato.json'), 'utf8'));
    const B = JSON.parse(readFileSync(join(tmpdir(), 'core3-medicoes', b, w, 'retrato.json'), 'utf8'));
    const key = e => JSON.stringify(e);
    const mapB = new Map(B.map(e => [e[0], e])), dif = [];
    for (const e of A) { const f = mapB.get(e[0]); if (!f) dif.push(['só em ' + a, e]); else if (key(e) !== key(f)) dif.push(['mudou', e, f]); }
    for (const e of B) if (!A.some(x => x[0] === e[0])) dif.push(['só em ' + b, e]);
    console.log(`${w}: ${a} ${A.length} elementos, ${b} ${B.length} elementos, ${dif.length} diferenças`);
    dif.slice(0, 15).forEach(d => console.log('  ' + JSON.stringify(d).slice(0, 400)));
  }
}
