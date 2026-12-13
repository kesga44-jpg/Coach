const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const css = fs.readFileSync(require('node:path').join(__dirname, 'style.css'), 'utf8');
test('mobile navigation retains touch target and safe area rules', () => {
  assert.match(css, /\.bottom-nav button\{min-height:44px/);
  assert.match(css, /padding-bottom:calc\(110px \+ env\(safe-area-inset-bottom, 0px\)\)/);
  assert.match(css, /\.top-actions \.icon-btn\{width:44px;height:44px/);
});
