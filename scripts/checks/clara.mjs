// Percorre a CLARA do início ao fim com dados de teste e devolve o que aconteceu.
export default async (p, { width, shot, sleep }) => {
  const ev = s => p.eval(s);
  const helpers = `
    window.__q = t => [...document.querySelectorAll('#diagnostico-form button, #diagnostico-form a')].find(b => b.textContent.trim().replace(/\\s+/g,' ').startsWith(t));
    window.__click = t => { const b = __q(t); if (!b) return 'FALTOU: ' + t; b.click(); return 'ok ' + t; };
    window.__fill = (ph, v) => { const i = [...document.querySelectorAll('#diagnostico-form input')].find(x => x.placeholder === ph); if (!i) return 'FALTOU campo ' + ph; i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); return 'ok ' + ph; };
    window.__log = () => document.querySelector('[data-chat-log]').innerText.replace(/\\n+/g, ' | ');
  `;
  await ev(helpers);
  await ev(`document.getElementById('diagnostico-form').scrollIntoView()`); await sleep(1800);
  // As opções só ficam visíveis depois da rolagem suave e da "digitação" da CLARA: espera por elas (até 6 s) em vez de um tempo fixo.
  for (let t = 0; t < 30 && !(await ev(`(b => !!b && b.checkVisibility({ visibilityProperty: true }))(__q('Perco oportunidades de venda'))`)); t++) await sleep(200);
  const steps = [];
  const wait = () => sleep(1600); // digitação da CLARA (1150 ms) + folga
  steps.push(await ev(`__click('Perco oportunidades de venda')`)); await sleep(200);
  steps.push(await ev(`__click('Continuar')`)); await wait();
  steps.push(await ev(`__click('Comércios')`)); steps.push(await ev(`__click('2 a 9 pessoas')`)); await sleep(200);
  steps.push(await ev(`__click('Continuar')`)); await wait();
  steps.push(await ev(`__click('WhatsApp')`)); steps.push(await ev(`__click('Não tenho')`)); await sleep(200);
  steps.push(await ev(`__click('Continuar')`)); await wait();
  steps.push(await ev(`__click('Quero receber o contato')`)); await wait();
  // tenta enviar vazio: deve mostrar erro de validação
  steps.push(await ev(`__click('Enviar solicitação')`)); await sleep(300);
  const errVazio = await ev(`(document.querySelector('#diagnostico-form [role=alert]')||{}).textContent || ''`);
  steps.push(await ev(`__fill('Como podemos te chamar?', 'Teste Silva')`));
  steps.push(await ev(`__fill('Nome da empresa (opcional)', 'Empresa Teste')`));
  steps.push(await ev(`__fill('(00) 00000-0000', '(11) 91234-5678')`));
  steps.push(await ev(`__fill('voce@empresa.com.br', 'teste@exemplo.com')`)); await sleep(200);
  const fontSizes = await ev(`[...document.querySelectorAll('#diagnostico-form input:not([type=checkbox])')].map(i => getComputedStyle(i).fontSize)`);
  steps.push(await ev(`(() => { const c = document.querySelector('#diagnostico-form input[type=checkbox]'); c.click(); return 'consent ' + c.checked; })()`)); await sleep(200);
  if (shot) await shot('clara-contato');
  steps.push(await ev(`__click('Enviar solicitação')`)); await sleep(2200);
  if (shot) await shot('clara-fim');
  const alert = await ev(`(document.querySelector('#diagnostico-form [role=alert]')||{}).textContent || ''`);
  const fallback = await ev(`(() => { const a = [...document.querySelectorAll('#diagnostico-form a')].find(a => /Enviar (pelo|por)/.test(a.textContent)); return a ? a.textContent.trim() + ' -> ' + decodeURIComponent(a.href).slice(0, 140) : null; })()`);
  const log = await ev(`__log()`);
  return { steps: steps.filter(s => !String(s).startsWith('ok')), errVazio, fontSizes, alert, fallback, fim: log.slice(-420) };
};
