# archive/tools — NÃO RODAR

Scripts da primeira implementação (dezembro/2026), guardados só como histórico.

- `build.mjs` **apaga `site/` inteira** (`fs.rmSync(out, { recursive: true })`) e a recria a partir do export antigo do Claude Design em `project/`.
  Desde 02/12/2026 a fonte da verdade é `site/` (copiada do artefato publicado, versão `1796224494-48f7`), e ela tem mudanças que **não existem** em `project/`.
  Rodar este script descarta o site atual.
- `dc-lite.js` é uma cópia **desatualizada** do runtime: falta a correção em `applyStyle` que preserva estilos aplicados pelo GSAP entre renderizações.
  A versão válida é `site/dc-lite.js`.

Além disso, os caminhos relativos (`..`) foram pensados para `tools/` na raiz; a partir de `archive/tools/` eles apontam para o lugar errado.

## Sugestão (não aplicada)
`project/` (export do Claude Design, com backups e screenshots) e `chats/` (conversas de design) também são só referência histórica.
Sugestão: movê-los para `archive/` num PR separado, depois que os sócios confirmarem que não precisam mais deles na raiz.
