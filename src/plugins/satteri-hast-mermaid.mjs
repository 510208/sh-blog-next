import { defineHastPlugin } from "satteri";

function element(tagName, properties, children = []) {
  return { type: "element", tagName, properties, children };
}

export const satteriHastMermaid = defineHastPlugin({
  name: "mermaid",
  element: {
    filter: ["pre"],
    visit(node, ctx) {
      const code = node.children.find((child) => child.type === "element" && child.tagName === "code");
      if (!code?.properties.className?.includes("language-mermaid")) return;
      // 原始碼只存於屬性，畫面僅呈現狀態與渲染後的流程圖。
      const wrapper = element("sh-mermaid", {
        className: ["sh-builtin-components"],
        dataCode: encodeURIComponent(ctx.textContent(code)),
      }, [
        element("div", { dataMermaidDiagram: "", tabIndex: 0 }),
        element("p", { dataMermaidStatus: "", role: "status", ariaLive: "polite" }, [
          { type: "text", value: "正在載入流程圖…" },
        ]),
      ]);
      ctx.replaceNode(node, wrapper);
    },
  },
});
