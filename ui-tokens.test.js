const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const css = fs.readFileSync(require('node:path').join(__dirname, 'style.css'), 'utf8');
test('semantic UI tokens are defined and used', () => {
  for (const token of ["--nav-desktop-bg","--nav-active-bg","--nav-text","--nav-muted","--control-border","--control-focus","--table-divider","--list-divider","--surface-subtle","--radius-pill"]) {
    assert.ok(css.includes(token + ':'), token + ' definition');
    assert.ok(css.includes('var(' + token + ')'), token + ' usage');
  }
});
