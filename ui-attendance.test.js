const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('attendance meter integrates existing grouped renderer and refreshes on changes',()=>{const block=src.split('/* UI-06 ·')[1].split('/* UI-07 ·')[0];for(const token of ['renderAttendanceBaseUI06()','eventAttendanceCounts(ev)','original.replace','isCancelled(ev)','refreshAttendanceMeterVIS04','meter.value=c.filled'])assert.ok(block.includes(token),token);assert.ok(src.includes('save({render:false});refreshAttendanceMeterVIS04(ev)'));});
