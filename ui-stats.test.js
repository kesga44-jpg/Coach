const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const src=fs.readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('statistics comparison reuses existing attendance calculations',()=>{const block=src.split('/* UI-09 ·')[1].split("document.addEventListener('click',handleClick)")[0];for(const token of ['renderStatsBaseUI09()','teamAttendanceStatsForTrainings(all)','attendanceStatsForTrainings(p.id,all)','all.slice(0,8)','!isCancelled(t)'])assert.ok(block.includes(token));});
