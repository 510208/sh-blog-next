let mermaidPromise: Promise<typeof import("mermaid")["default"]> | undefined;
let renderQueue = Promise.resolve();
let nextId = 0;

function loadMermaid() {
  mermaidPromise ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "dark",
      suppressErrorRendering: true,
      flowchart: { htmlLabels: false },
    });
    return mermaid;
  });
  return mermaidPromise;
}

class MermaidDiagram extends HTMLElement {
  connectedCallback() {
    if (this.dataset.initialized) return;
    const source = this.querySelector<HTMLElement>("[data-mermaid-source]");
    const diagram = this.querySelector<HTMLElement>("[data-mermaid-diagram]");
    const tabs = Array.from(this.querySelectorAll<HTMLButtonElement>("[data-mermaid-tab]"));
    const status = this.querySelector<HTMLElement>("[data-mermaid-status]");
    if (!source || !diagram || tabs.length !== 2 || !status) return;
    this.dataset.initialized = "true";
    // 渲染使用原始碼屬性，保留 Expressive Code 已建立的高亮 DOM。
    const code = decodeURIComponent(this.dataset.code ?? "");

    const id = `mermaid-diagram-${++nextId}`;
    const panels = [diagram, source];
    tabs.forEach((tab, index) => {
      tab.id = `${id}-tab-${index}`;
      panels[index].id = `${id}-panel-${index}`;
      tab.setAttribute("aria-controls", panels[index].id);
      panels[index].setAttribute("aria-labelledby", tab.id);
    });
    status.hidden = false;
    status.textContent = "正在載入流程圖…";

    const showDiagram = (show: boolean) => {
      diagram.hidden = !show;
      source.hidden = show;
      tabs.forEach((tab, index) => {
        const selected = index === (show ? 0 : 1);
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
    };
    let userSelected = false;
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        userSelected = true;
        showDiagram(index === 0);
      });
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const target = event.key === "Home" ? 0 : event.key === "End" ? 1 : 1 - index;
        tabs[target].focus();
        tabs[target].click();
      });
    });

    // Mermaid 使用共用渲染狀態；依序處理多張圖，避免跨圖干擾。
    renderQueue = renderQueue.then(async () => {
      if (!this.isConnected) return;
      try {
        const mermaid = await loadMermaid();
        if (!this.isConnected) return;
        const { svg, bindFunctions } = await mermaid.render(`${id}-svg`, code);
        if (!this.isConnected) return;
        diagram.innerHTML = svg;
        bindFunctions?.(diagram);
        status.hidden = true;
        if (!userSelected) showDiagram(true);
      } catch {
        // 保留可讀原始碼，單張圖語法錯誤不影響其他文章內容。
        status.textContent = "流程圖無法載入，請檢查 Mermaid 語法或重新整理頁面。原始碼如下。";
        status.hidden = false;
        showDiagram(false);
      }
    });
  }
}

// 自訂元素會在 Astro 頁面切換後自動初始化新增的圖表。
if (!customElements.get("sh-mermaid")) {
  customElements.define("sh-mermaid", MermaidDiagram);
}
