process.argv[1] = 'x';
const m = await import(new URL('../../scripts/medir.mjs', import.meta.url));
await m.main([]);
