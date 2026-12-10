// 390: cartão inteiro de cada problema (duas capturas por cartão: topo e base)
export default async (p, { width, shot, sleep }) => {
  const ev = s => p.eval(s);
  for (let i = 0; i < 4; i++) {
    await ev(`(() => { const e = document.getElementById('problemas'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 64); })()`); await sleep(900);
    await ev(`[...document.querySelectorAll('#problemas [aria-label="Escolher problema"] button')][${i}].click()`); await sleep(1400);
    await ev(`(() => { const a = document.querySelectorAll('#problemas .c3-pb')[${i}]; scrollTo(0, a.getBoundingClientRect().top + scrollY - 70); })()`); await sleep(700);
    await shot('cel' + i + 'a');
    await ev(`(() => { const a = document.querySelectorAll('#problemas .c3-pb')[${i}]; scrollTo(0, a.getBoundingClientRect().bottom + scrollY - 780); })()`); await sleep(700);
    await shot('cel' + i + 'b');
  }
  return await ev(`[...document.querySelectorAll('#problemas .c3-pb')].map(a => Math.round(a.getBoundingClientRect().height))`);
};
