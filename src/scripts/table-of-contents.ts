function initializeToc(root: HTMLElement) {
  const controller = new AbortController();
  const { signal } = controller;
  let frame = 0;
  let animation: Animation | undefined;
  let targetOpen = false;
  const details = root.querySelector("details");
  const summary = root.querySelector("summary");
  const panel = root.querySelector<HTMLElement>("nav");
  if (!details || !summary || !panel) return () => {};
  targetOpen = details.open;
  summary.setAttribute("aria-expanded", String(details.open));

  const links = Array.from(
    root.querySelectorAll<HTMLAnchorElement>("[data-heading-slug]"),
  );
  const headings = links
    .map((link) => ({
      link,
      heading: document.getElementById(link.dataset.headingSlug ?? ""),
    }))
    .filter(
      (item): item is { link: HTMLAnchorElement; heading: HTMLElement } =>
        !!item.heading,
    );
  let active: HTMLAnchorElement | undefined;

  const update = () => {
    frame = 0;
    const top =
      (document.querySelector("header")?.getBoundingClientRect().bottom ?? 0) +
      24;
    const positions = headings.map((item) => ({
      ...item,
      rect: item.heading.getBoundingClientRect(),
    }));
    // 優先標示視窗中最靠近閱讀起點的標題；長段落則延續上一個章節。
    const visible = positions.find(
      ({ rect }) => rect.top >= top && rect.top < innerHeight,
    );
    const previous = positions.filter(({ rect }) => rect.top < top).at(-1);
    const current = (visible ?? previous)?.link;
    if (current === active) return;
    active?.removeAttribute("aria-current");
    current?.setAttribute("aria-current", "location");
    active = current;
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", schedule, { passive: true, signal });
  window.addEventListener("hashchange", schedule, { signal });
  document.addEventListener("astro:page-load", schedule, { signal });
  document.fonts.ready.then(() => {
    if (root.isConnected && !signal.aborted) schedule();
  });
  schedule();

  summary.addEventListener(
    "click",
    (event) => {
      event.preventDefault();
      setOpen(!targetOpen);
    },
    { signal },
  );
  root.addEventListener(
    "click",
    (event) => {
      if (
        root.dataset.mobile === "true" &&
        event.target instanceof Element &&
        event.target.closest("a")
      ) {
        setOpen(false);
        summary.focus({ preventScroll: true });
      }
    },
    { signal },
  );
  document.addEventListener(
    "click",
    (event) => {
      if (
        root.dataset.mobile === "true" &&
        event.target instanceof Node &&
        !root.contains(event.target)
      )
        setOpen(false);
    },
    { signal },
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (
        event.key !== "Escape" ||
        root.dataset.mobile !== "true" ||
        !targetOpen
      )
        return;
      setOpen(false);
      summary.focus({ preventScroll: true });
    },
    { signal },
  );

  function setOpen(open: boolean) {
    if (!details || !panel || open === targetOpen) return;
    targetOpen = open;
    // 收合前保留 details 的 open；動畫結束再隱藏，快速反向操作也不中斷畫面。
    const height = details.open ? panel.getBoundingClientRect().height : 0;
    const opacity = details.open ? getComputedStyle(panel).opacity : "0";
    animation?.cancel();
    details.open = true;
    panel.inert = !open;
    root.querySelector("summary")?.setAttribute("aria-expanded", String(open));
    const finish = () => {
      details.open = open;
      panel.inert = false;
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const fullHeight = panel.getBoundingClientRect().height;
    const currentAnimation = panel.animate(
      [
        { height: `${height}px`, opacity },
        { height: `${open ? fullHeight : 0}px`, opacity: open ? 1 : 0 },
      ],
      { duration: open ? 220 : 180, easing: "ease-out", fill: "both" },
    );
    animation = currentAnimation;
    currentAnimation.onfinish = () => {
      if (animation !== currentAnimation) return;
      finish();
      currentAnimation.cancel();
      animation = undefined;
    };
  }

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    animation?.cancel();
  };
}

let cleanup: Array<() => void> = [];

function disposeTocs() {
  cleanup.forEach((dispose) => dispose());
  cleanup = [];
}

// Astro 換頁前清理舊節點的事件與動畫，載入後重新綁定一般 HTML 元素。
function initializeTocs() {
  disposeTocs();
  cleanup = Array.from(
    document.querySelectorAll<HTMLElement>("[data-article-toc]"),
    initializeToc,
  );
}

document.addEventListener("astro:before-swap", disposeTocs);
document.addEventListener("astro:page-load", initializeTocs);
initializeTocs();
export {};
