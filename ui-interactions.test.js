const test=require('node:test');
const assert=require('node:assert/strict');
const css=require('node:fs').readFileSync(require('node:path').join(__dirname,'style.css'),'utf8');
test('interaction feedback respects motion preferences and keyboard focus',()=>{const block=css.split('/* UI-10 ·')[1];for(const token of ['prefers-reduced-motion:no-preference',':focus-visible',':not(:disabled):active','hover:hover'])assert.ok(block.includes(token));assert.ok(css.includes('prefers-reduced-motion:reduce'));});
