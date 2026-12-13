const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('player overview reuses existing metrics and profile',()=>{const block=src.split('/* UI-05 ·')[1].split("document.addEventListener('click',handleClick)")[0];for(const token of ['renderPlayerProfileBaseUI05()','attendancePct(p.id,teamId)','matchTotals(p.id,teamId)','data-edit-idp','if(!p)return original'])assert.ok(block.includes(token));});
