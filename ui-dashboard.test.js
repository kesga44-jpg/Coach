const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('dashboard consolidates event actions and preserves existing destinations',()=>{const block=src.split('function renderDashboard(){')[1].split('function renderPlayers()')[0];for(const token of ['vis-event-grid','vis-next-training','vis-next-match','data-attendance','data-training-open','data-add-training','data-match-day','data-coach-reflection','data-go="notes"','data-go="season"','data-go="coachtoolkit"'])assert.ok(block.includes(token),token);assert.equal((block.match(/VOLGENDE TRAINING/g)||[]).length,1);assert.equal((block.match(/VOLGENDE WEDSTRIJD/g)||[]).length,1);});
