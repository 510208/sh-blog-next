let controller: AbortController | undefined;

function initializeSeriesNavigation() {
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;

  for (const root of document.querySelectorAll<HTMLElement>(
    "[data-series-navigation]",
  )) {
    const panels = Array.from(
      root.querySelectorAll<HTMLElement>("[data-series-panel]"),
    );
    const select = root.querySelector<HTMLSelectElement>("select");
    const selector = root.querySelector<HTMLElement>("[data-series-selector]");

    const update = () => {
      const requested = new URL(location.href).searchParams.get("series");
      const selected =
        panels.find((panel) => panel.dataset.seriesPanel === requested) ??
        panels[0];
      for (const panel of panels) panel.hidden = panel !== selected;
      if (select) select.value = selected?.dataset.seriesPanel ?? "";
    };

    // 無 JavaScript 時保留各系列連結；啟用後才顯示選擇器並收合非目前系列。
    selector?.classList.replace("hidden", "flex");
    select?.addEventListener(
      "change",
      () => {
        const url = new URL(location.href);
        url.searchParams.set("series", select.value);
        // 保留 Astro Router 的 history state，讓瀏覽器上一頁仍能還原系列選擇。
        history.pushState(history.state, "", url);
        update();
      },
      { signal },
    );
    window.addEventListener("popstate", update, { signal });
    update();
  }
}

document.addEventListener("astro:before-swap", () => controller?.abort());
document.addEventListener("astro:page-load", initializeSeriesNavigation);
initializeSeriesNavigation();
export {};
