const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('training preparation preserves existing training day',()=>{const block=src.split('/* UI-07 ·')[1].split("document.addEventListener('click',handleClick)")[0];for(const token of ['renderTrainingDayBaseUI07()','eventAttendanceCounts(t)','number(item.duration)','data-training-open','data-training-review','isCancelled(t)'])assert.ok(block.includes(token));});
