process.argv[1] = 'x';
const m = await import(new URL('../../scripts/medir.mjs', import.meta.url));
await m.main([{ w: 390, h: 844, mobile: true, reduce: true }]);
