const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('attendance progress wraps existing grouped renderer',()=>{const block=src.split('/* UI-06 ·')[1].split("document.addEventListener('click',handleClick)")[0];for(const token of ['renderAttendanceBaseUI06()','eventAttendanceCounts(ev)','${original}','isCancelled(ev)'])assert.ok(block.includes(token));});
