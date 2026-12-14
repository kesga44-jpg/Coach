const test=require('node:test');
const assert=require('node:assert/strict');
const css=require('node:fs').readFileSync(require('node:path').join(__dirname,'style.css'),'utf8');
test('tablet navigation preserves a dedicated sidebar and touch targets',()=>{const block=css.split('/* VIS-01 ·')[1];for(const token of ['min-width:740px','max-width:1180px','--sidebar:112px','.sidebar{display:flex','.bottom-nav{display:none}','min-height:48px','minmax(0,1fr)'])assert.ok(block.includes(token));});
