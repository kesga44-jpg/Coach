const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('match day integrates selection metrics and preserves existing actions',()=>{const block=src.split('/* UI-08 ·')[1].split('/* UI-09 ·')[0];for(const token of ['renderMatchDayBaseUI08()','selectionWarnings(m)','!starters.has(id)','vis-match-facts','data-go="matches"'])assert.ok(block.includes(token),token);assert.ok(!block.includes('class="card match-preparation"'));const base=src.split('function renderMatchDay(){')[1].split('function globalSearchItems')[0];for(const token of ['data-match-sheet','data-match-analysis','data-edit-match-stat','data-edit-bench'])assert.ok(base.includes(token),token);});
