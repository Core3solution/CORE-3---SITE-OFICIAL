process.argv[1] = 'x';
const m = await import(new URL('../../scripts/medir.mjs', import.meta.url));
await m.main([{ w: 1180, h: 600, mobile: false }, { w: 1024, h: 768, mobile: false }, { w: 1366, h: 657, mobile: false }, { w: 820, h: 1180, mobile: true }, { w: 390, h: 844, mobile: true, reduce: true }]);
