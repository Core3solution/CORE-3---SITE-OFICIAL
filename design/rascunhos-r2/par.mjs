// Disparador paralelo: um Chrome + um servidor por largura, portas próprias.
// Uso: CHECK=arquivo.mjs node design/rascunhos-r2/par.mjs <rotulo> [larguras separadas por vírgula]
// Saída: %TEMP%/core3-medicoes/<rotulo>/<largura>/ e um resumo em <rotulo>/todas.json
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir, cpus } from 'node:os';
import { fileURLToPath } from 'node:url';
const [label = 'par', lista] = process.argv.slice(2);
const VP = { 1440: [900, 0], 1366: [657, 0], 1180: [700, 0], 1024: [768, 0], 820: [1180, 1], 390: [844, 1], 360: [740, 1] };
const ws = lista ? lista.split(',') : Object.keys(VP).reverse();
const OFF = Number(process.env.OFF || 0); // OFF=20 para rodar dois disparadores ao mesmo tempo
const MAX = Math.max(1, cpus().length - 1);
const one = (key, k) => new Promise(res => {
  const [w, h0] = String(key).split('x'); const [hDef, mob] = VP[w] || [800, +w < 820 ? 1 : 0]; const h = +h0 || hDef;
  const code = `process.argv[1]='x';const m=await import(${JSON.stringify(new URL('../../scripts/medir.mjs', import.meta.url).href)});await m.main([{w:${w},h:${h},mobile:${!!mob}${process.env.REDUCE ? ',reduce:true' : ''}}]);`;
  const c = spawn(process.execPath, ['--input-type=module', '-e', code, '--', 'x', `${label}/${key}`, process.env.SITE || 'site', String(8100 + OFF + k)], { env: { SERVER: fileURLToPath(new URL('srv.py', import.meta.url)), ...process.env, ONLY: '1', DBG: String(9400 + OFF + k) }, stdio: ['ignore', 'ignore', 'pipe'] });
  let err = ''; c.stderr.on('data', d => { const t = String(d); if (!/HTTP\/1\.[01]" (200|304)|Serving HTTP/.test(t)) err += t; });
  c.on('exit', code => { let r; try { r = JSON.parse(readFileSync(join(tmpdir(), 'core3-medicoes', label, String(key), 'result.json'), 'utf8'))[0]; } catch { r = { viewport: key, erro: err.slice(-1500) || 'sem result.json, código ' + code }; } res(r); });
});
const out = []; let i = 0;
await Promise.all(Array.from({ length: Math.min(MAX, ws.length) }, async () => { while (i < ws.length) { const k = i++; out[k] = await one(ws[k], k); } }));
mkdirSync(join(tmpdir(), 'core3-medicoes', label), { recursive: true });
writeFileSync(join(tmpdir(), 'core3-medicoes', label, 'todas.json'), JSON.stringify(out, null, 2));
for (const r of out) console.log(JSON.stringify({ vp: r.viewport, erro: r.erro, console: r.console?.length, exc: r.exceptions, failed: r.failed, cls: r.cls?.total, clsTop: r.cls?.maiores?.slice(0, 3), check: r.check }));
console.log('saída em', join(tmpdir(), 'core3-medicoes', label));
