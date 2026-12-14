const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('training metrics integrate into existing hero and retain actions',()=>{const block=src.split('/* UI-07 ·')[1].split('/* UI-08 ·')[0];for(const token of ['renderTrainingDayBaseUI07()','eventAttendanceCounts(t)','number(item.duration)','data-training-open','isCancelled(t)','vis-training-facts','vis-training-more','data-save-training-template','data-duplicate-training','data-delete-training'])assert.ok(block.includes(token),token);assert.ok(!block.includes('class="card training-preparation"'));});
