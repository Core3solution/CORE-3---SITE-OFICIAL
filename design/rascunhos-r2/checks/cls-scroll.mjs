export default async (p, { width, sleep }) => {
  const ev = s => p.eval(s);
  await ev(`scrollTo(0,0)`); await ev(`location.reload()`); await sleep(3500);
  await ev(`window.__ls=[];new PerformanceObserver(l=>{for(const e of l.getEntries()){if(e.hadRecentInput)continue;window.__ls.push({v:+e.value.toFixed(4),y:Math.round(scrollY),src:e.sources.map(s=>{const n=s.node;const d=n&&n.nodeType===1?n:n&&n.parentElement;const sec=d&&d.closest('section');return (sec?sec.id+' ':'')+(d?(d.tagName+'.'+(typeof d.className==='string'?d.className:'')+'|'+(d.textContent||'').trim().slice(0,28)):'?')+' '+JSON.stringify([Math.round(s.previousRect.x),Math.round(s.previousRect.y),Math.round(s.previousRect.width),Math.round(s.previousRect.height)])+'->'+JSON.stringify([Math.round(s.currentRect.x),Math.round(s.currentRect.y),Math.round(s.currentRect.width),Math.round(s.currentRect.height)])})})}}).observe({type:'layout-shift'})`);
  const H = await ev('document.documentElement.scrollHeight'), h = await ev('innerHeight');
  for (let y = 0; y < H; y += Math.round(h * 0.7)) { await ev(`scrollTo(0, ${y})`); await sleep(120); }
  await sleep(1500);
  return (await ev('window.__ls')).filter(e => e.v >= 0.003);
};
