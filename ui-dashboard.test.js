const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('dashboard action panel preserves original dashboard and delegates existing actions',()=>{const block=src.split('/* UI-04 ·')[1].split("document.addEventListener('click',handleClick)")[0];assert.match(block,/renderDashboardBaseUI04\(\)/);for(const action of ['data-attendance','data-training-open','data-add-training','data-match-day','data-coach-reflection'])assert.ok(block.includes(action));});
