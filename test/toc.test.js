import assert from "node:assert/strict";
import test from "node:test";
import toc from "../_config/toc.js";

test("only headings from h2 to h5 with IDs appear", () => {
  assert.equal(toc('<h1 id="a">A</h1><h2>B</h2><h6 id="c">C</h6>'), "");
});

test("nested links follow the heading levels and escape labels and IDs", () => {
  const html = '<h2 id="a">A &amp; B #</h2><h3 id="b&quot;c"><em>C</em></h3><h2 id="d">D</h2>';
  assert.equal(toc(html), '<div class="list-group"><ol>' +
    '<li><a href="#a">A &amp; B</a><ol><li><a href="#b&quot;c">C</a></li></ol></li>' +
    '<li><a href="#d">D</a></li></ol></div>');
});
