import katex from "katex";
import { defineMdastPlugin } from "satteri";

function renderMath(node, ctx, displayMode, options) {
  const { enable, ...renderOptions } = options;
  if (!enable) {
    // 停用時仍辨識公式邊界，避免 MDX 把 LaTeX 大括號當成 JavaScript。
    const delimiter = displayMode ? "$$" : "$";
    const text = { type: "text", value: `${delimiter}${node.value}${delimiter}` };
    ctx.replaceNode(node, displayMode ? { type: "paragraph", children: [text] } : text);
    return;
  }
  // 在轉換成 HAST 前讀取公式，避免 LaTeX 的反斜線被當成一般文字轉義。
  const html = katex.renderToString(node.value, {
    ...renderOptions,
    // 每個公式使用獨立巨集表，避免某篇文章的定義影響其他文章。
    macros: { ...options.macros },
    displayMode,
  });

  // rawHtml 讓 Satteri 解析產生的 HTML，MDX 不會將公式中的大括號視為 JS。
  // 區塊公式使用 div，避免 Markdown 將它包進段落。
  ctx.replaceNode(node, {
    rawHtml: displayMode ? `<div class="math-display">${html}</div>` : html,
  });
}

export function satteriMdastKatex(options) {
  return defineMdastPlugin({
    name: "katex",
    inlineMath(node, ctx) {
      renderMath(node, ctx, false, options);
    },
    math(node, ctx) {
      renderMath(node, ctx, true, options);
    },
  });
}
