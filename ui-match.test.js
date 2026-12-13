const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('match preparation preserves existing renderer and selection checks',()=>{const block=src.split('/* UI-08 ·')[1].split("document.addEventListener('click',handleClick)")[0];for(const token of ['renderMatchDayBaseUI08()','selectionWarnings(m)','!starters.has(id)','data-match-sheet','data-go="matches"'])assert.ok(block.includes(token));});
