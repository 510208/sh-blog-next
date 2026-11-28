import katex from "katex";
import { defineMdastPlugin } from "satteri";

function renderMath(node, ctx, displayMode) {
  // 在轉換成 HAST 前讀取公式，避免 LaTeX 的反斜線被當成一般文字轉義。
  const html = katex.renderToString(node.value, {
    displayMode,
    throwOnError: true,
    trust: false,
    output: "htmlAndMathml",
  });

  // rawHtml 讓 Satteri 解析產生的 HTML，MDX 不會將公式中的大括號視為 JS。
  // 區塊公式使用 div，避免 Markdown 將它包進段落。
  ctx.replaceNode(node, {
    rawHtml: displayMode ? `<div class="math-display">${html}</div>` : html,
  });
}

export const satteriMdastKatex = defineMdastPlugin({
  name: "katex",
  inlineMath(node, ctx) {
    renderMath(node, ctx, false);
  },
  math(node, ctx) {
    renderMath(node, ctx, true);
  },
});
