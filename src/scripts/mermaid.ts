export {};

let mermaidPromise: Promise<typeof import("mermaid")["default"]> | undefined;
let renderQueue = Promise.resolve();
let nextId = 0;

function loadMermaid() {
  mermaidPromise ??= import("mermaid").then(({ default: mermaid }) => {
    const settingsElement = document.querySelector<HTMLElement>("#mermaid-settings");
    const settings = JSON.parse(settingsElement?.dataset.settings ?? "{}");
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: settings.securityLevel ?? "strict",
      theme: settings.theme ?? "dark",
      suppressErrorRendering: true,
      flowchart: { htmlLabels: settings.htmlLabels ?? false },
    });
    return mermaid;
  });
  return mermaidPromise;
}

class MermaidDiagram extends HTMLElement {
  connectedCallback() {
    if (this.dataset.initialized) return;
    const diagram = this.querySelector<HTMLElement>("[data-mermaid-diagram]");
    const status = this.querySelector<HTMLElement>("[data-mermaid-status]");
    if (!diagram || !status) return;
    this.dataset.initialized = "true";
    const code = decodeURIComponent(this.dataset.code ?? "");
    const id = `mermaid-diagram-${++nextId}`;
    status.hidden = false;
    status.textContent = "正在載入流程圖…";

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

      } catch {
        // 單張圖語法錯誤不影響其他圖表與文章內容。
        status.textContent = "流程圖無法載入，請檢查 Mermaid 語法或重新整理頁面。";
        status.hidden = false;

      }
    });
  }
}

// 自訂元素會在 Astro 頁面切換後自動初始化新增的圖表。
if (!customElements.get("sh-mermaid")) {
  customElements.define("sh-mermaid", MermaidDiagram);
}
