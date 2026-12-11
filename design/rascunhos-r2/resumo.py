# Resumo de uma saída do par.mjs (lê o stdout em JSON por linha)
import sys, json
for l in sys.stdin:
    if not l.startswith('{'): print(l.strip()); continue
    r = json.loads(l); c = r.get('check')
    print(r['vp'], 'erro:', r.get('erro'), '| console', r['console'], '| failed', len(r['failed'] or []), '| exc', r['exc'], '| cls', r['cls'], r['clsTop'][:2])
    if c and 'etapas' in c:
        print('   op', c['op'], 'quadroH', [e['quadroH'] for e in c['etapas']], 'cur', [e['cur'] for e in c['etapas']], 'cabe', [e['cabe'] for e in c['etapas']], 'vaza', c['etapas'][-1].get('vaza'), 'gradeH', c['etapas'][-1]['gradeH'])
        print('   seg telas', [s['telas'][0] for s in c['seg']], 'cortes', [s['cortado'] for s in c['seg']], 'painelH', [s['painelH'] for s in c['seg']], c.get('teclado'))
    elif c: print('   check', json.dumps(c, ensure_ascii=False)[:1500])
