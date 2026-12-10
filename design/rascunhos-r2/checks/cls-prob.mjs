export default async (p, { width, sleep }) => {
  const ev = s => p.eval(s);
  await ev(`window.__ls=[];new PerformanceObserver(l=>{for(const e of l.getEntries()){window.__ls.push({v:+e.value.toFixed(4),t:Math.round(e.startTime),inp:e.hadRecentInput,src:e.sources.map(s=>{const n=s.node;const d=n&&n.nodeType===1?n:n&&n.parentElement;return (d?(d.tagName+'.'+(d.className||'')+'|'+(d.textContent||'').trim().slice(0,30)):'?')+' '+JSON.stringify([Math.round(s.previousRect.x),Math.round(s.previousRect.y),Math.round(s.previousRect.width)])+'->'+JSON.stringify([Math.round(s.currentRect.x),Math.round(s.currentRect.y),Math.round(s.currentRect.width)])})})}}).observe({type:'layout-shift'})`);
  await ev(`(() => { const e = document.getElementById('problemas'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 64); })()`); await sleep(1600);
  await ev(`window.__ls=[]`);
  for (let i = 0; i < 4; i++) { await ev(`[...document.querySelectorAll('#problemas [aria-label="Escolher problema"] button')][${i}].click()`); await sleep(1500); }
  return await ev(`window.__ls`);
};
