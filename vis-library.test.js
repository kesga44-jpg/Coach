const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('calendar retains all three months and opens current month',()=>{const b=src.split('function renderSeason(){')[1].split('function seasonPlanningRow')[0];for(const t of ['vis-season-month','TODAY().slice(0,7)','renderMonthCalendar(k,schedule)','seasonPlanningRow','data-edit-periodization'])assert.ok(b.includes(t),t);});
test('knowledge keeps key points and document actions',()=>{const b=src.split('function renderKnowledge(){')[1].split('function showKnowledgeSummary')[0];for(const t of ['vis-knowledge-points','k.points.slice(0,4)','data-knowledge-open','data-knowledge-upload','renderVc2Section()'])assert.ok(b.includes(t),t);});
