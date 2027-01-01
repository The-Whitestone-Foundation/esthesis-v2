import { parseDocument, DomUtils } from "htmlparser2";
import { escapeHtml } from "markdown-it/lib/common/utils.mjs";

function render(items) {
  if (!items.length) return "";
  const links = items.map(({ id, title, children }) =>
    `<li><a href="#${escapeHtml(id)}">${escapeHtml(title)}</a>${render(children)}</li>`
  );
  return `<ol>${links.join("")}</ol>`;
}

export default function toc(content) {
  if (!content) return "";
  const headings = DomUtils.findAll(
    element => /^h[2-5]$/.test(element.name) && element.attribs.id,
    parseDocument(content).children
  );
  const root = { level: 0, children: [] };
  const stack = [root];
  for (const heading of headings) {
    const level = Number(heading.name[1]);
    const title = DomUtils.textContent(heading).replace(/ #$/, "").trim();
    if (!title) continue;
    while (stack.at(-1).level >= level) stack.pop();
    const item = { level, title, id: heading.attribs.id, children: [] };
    stack.at(-1).children.push(item);
    stack.push(item);
  }
  return root.children.length ? `<div class="list-group">${render(root.children)}</div>` : "";
}
