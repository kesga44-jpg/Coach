const test=require('node:test');
const assert=require('node:assert/strict');
const src=require('node:fs').readFileSync(require('node:path').join(__dirname,'app.js'),'utf8');
test('dashboard preference preserves original renderer and defaults open',()=>{const block=src.split('/* UI-11 ·')[1].split("document.addEventListener('click',handleClick)")[0];for(const token of ['renderDashboardBaseUI11()','localStorage.getItem','localStorage.setItem','HTMLDetailsElement','<summary>','catch{return false}'])assert.ok(block.includes(token));});
