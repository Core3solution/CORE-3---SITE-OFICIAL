process.argv[1] = 'x';
const m = await import(new URL('../../scripts/medir.mjs', import.meta.url));
await m.main([{ w: 1440, h: 900, mobile: false, path: '?fundo=grafite' }, { w: 390, h: 844, mobile: true, path: '?fundo=grafite' }, { w: 1180, h: 600, mobile: false }, { w: 1024, h: 768, mobile: false }, { w: 1366, h: 657, mobile: false }]);
