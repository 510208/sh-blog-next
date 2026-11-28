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
      // 保留原始碼與 meta，交由後續 Expressive Code 處理語法及行高亮。
      const wrapper = element("sh-mermaid", {
        className: ["sh-builtin-components"],
        dataCode: encodeURIComponent(ctx.textContent(code)),
      }, [
        element("div", { className: ["mermaid-tabs"], role: "tablist", ariaLabel: "Mermaid" },
          ["流程圖", "原始碼"].map((label, index) => element("button", {
            type: "button", role: "tab", ariaSelected: index === 1 ? "true" : "false",
            tabIndex: index === 1 ? 0 : -1, dataMermaidTab: index === 0 ? "diagram" : "source",
          }, [{ type: "text", value: label }]))),
        element("div", { dataMermaidDiagram: "", role: "tabpanel", tabIndex: 0, hidden: true }),
        element("div", { dataMermaidSource: "", role: "tabpanel", tabIndex: 0 }, [node]),
        element("p", { dataMermaidStatus: "", role: "status", ariaLive: "polite", hidden: true }),
      ]);
      ctx.replaceNode(node, wrapper);
    },
  },
});
