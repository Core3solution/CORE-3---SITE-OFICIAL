// Quanto tempo a CLARA fica "digitando…" (celular: folha da CLARA A; desktop: chat da seção).
//   CHECK=scripts/checks/digitando.mjs node design/rascunhos-r2/par.mjs digitando 390,1440
// Meta (12/12/2026): ~400 ms abaixo de 820 px; 1150 ms no desktop (sem mudança).
export default async (p, { width, sleep }) => {
  const ev = js => p.eval(js);
  await ev(`(() => { const h = document.documentElement; h.style.scrollBehavior = 'auto'; window.scrollTo(0, document.getElementById('diagnostico').getBoundingClientRect().top + scrollY - 64); h.style.scrollBehavior = ''; })()`);
  await sleep(1500);
  /* digitando = no celular o status da folha; no desktop a bolha "CLARA está digitando" */
  const TEM = width < 820
    ? `(() => { const e = document.querySelector('.c3-fl-l1 em'); return !!e && e.textContent === 'digitando…'; })()`
    : `!!document.querySelector('[aria-label="CLARA está digitando"]')`;
  const DISPARA = width < 820
    ? `document.querySelector('.c3-cv-btn').click()`
    : `(() => { const b = [...document.querySelectorAll('[data-chat-panel] button:not([data-copt])')].find(x => x.offsetParent && getComputedStyle(x).backgroundColor === 'rgb(34, 211, 238)'); if (b) b.click(); })()`;
  if (width >= 820) { await ev(`document.querySelector('#diagnostico [data-copt]').click()`); await sleep(300); }
  const t0 = Date.now(); await ev(DISPARA);
  let viu = 0, fim = 0;
  while (Date.now() - t0 < 3000) { const t = await ev(TEM); if (t && !viu) viu = Date.now() - t0; if (!t && viu) { fim = Date.now() - t0; break; } await sleep(15); }
  return { width, apareceu: viu, sumiu: fim, duracaoMs: fim && viu ? fim - viu : null };
};
