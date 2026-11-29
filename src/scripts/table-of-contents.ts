function initializeToc(root: HTMLElement) {
  const controller = new AbortController();
  const { signal } = controller;
  const highlightMode = root.dataset.highlight ?? "all";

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
  let active = new Set<HTMLAnchorElement>();
  let current: HTMLAnchorElement | undefined;
  const article = document.getElementById("post-content");
  const articleHeadings = Array.from(
    article?.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6") ?? [],
  );
  const branches = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-toc-toggle]"),
  ).flatMap((button) => {
    const item = button.closest<HTMLElement>("[data-toc-item]");
    const children = item?.querySelector<HTMLElement>(
      ":scope > [data-toc-children]",
    );
    const link = item?.querySelector<HTMLAnchorElement>("[data-heading-slug]");
    const heading =
      link && document.getElementById(link.dataset.headingSlug ?? "");
    if (!children || !heading) return [];

    const index = articleHeadings.indexOf(heading);
    const depth = Number(heading.tagName.slice(1));
    // 以整段章節判斷閱讀位置，長段落與被 maxDepth 排除的標題也能維持展開。
    const end =
      index < 0
        ? undefined
        : articleHeadings
            .slice(index + 1)
            .find((next) => Number(next.tagName.slice(1)) <= depth);
    return [
      {
        button,
        children,
        heading,
        end,
        defaultOpen: children.dataset.defaultOpen === "true",
        inView: false,
        manualOpen: undefined as boolean | undefined,
      },
    ];
  });

  function setBranchOpen(branch: (typeof branches)[number], open: boolean) {
    if (branch.children.dataset.open === String(open)) return;
    if (!open && branch.children.contains(document.activeElement)) {
      branch.button.focus({ preventScroll: true });
    }
    branch.children.dataset.open = String(open);
    branch.children.inert = !open;
    branch.children.setAttribute("aria-hidden", String(!open));
    branch.button.setAttribute("aria-expanded", String(open));
  }

  for (const branch of branches) {
    branch.button.addEventListener(
      "click",
      () => {
        branch.manualOpen = branch.children.dataset.open !== "true";
        setBranchOpen(branch, branch.manualOpen);
      },
      { signal },
    );
  }

  const update = () => {
    frame = 0;
    const top = Math.max(
      0,
      document.querySelector("header")?.getBoundingClientRect().bottom ?? 0,
    );
    const positions = headings.map((item) => ({
      ...item,
      rect: item.heading.getBoundingClientRect(),
    }));
    const articleBottom = article?.getBoundingClientRect().bottom ?? 0;
    for (const branch of branches) {
      const start = branch.heading.getBoundingClientRect();
      const end = branch.end?.getBoundingClientRect().top ?? articleBottom;
      const inView = start.height > 0 && start.top < innerHeight && end > top;
      // 手動切換在同一閱讀區間內保留；進入或離開章節後再交還自動控制。
      if (inView !== branch.inView) branch.manualOpen = undefined;
      branch.inView = inView;
      setBranchOpen(
        branch,
        branch.manualOpen ?? (branch.defaultOpen || inView),
      );
    }
    // 標題只要有部分出現在導覽列下方就高亮；長段落沒有可見標題時延續上一章節。
    const visible = positions.filter(
      ({ rect }) =>
        rect.height > 0 && rect.bottom > top && rect.top < innerHeight,
    );
    const previous = positions.filter(({ rect }) => rect.top < top).at(-1);
    const candidates =
      visible.length > 0 ? visible : previous ? [previous] : [];
    let highlighted = candidates;
    if (highlightMode === "first") {
      highlighted = candidates.slice(0, 1);
    } else if (highlightMode === "none") {
      highlighted = [];
    }
    const nextActive = new Set(highlighted.map(({ link }) => link));

    for (const link of active) {
      if (!nextActive.has(link)) link.removeAttribute("data-active");
    }
    for (const link of nextActive) {
      if (!active.has(link)) link.setAttribute("data-active", "true");
    }
    active = nextActive;

    // 多個可見章節共用高亮，但輔助技術的目前閱讀位置仍只指定一個。
    const nextCurrent = candidates[0]?.link;
    if (current !== nextCurrent) {
      current?.removeAttribute("aria-current");
      nextCurrent?.setAttribute("aria-current", "location");
      current = nextCurrent;
    }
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
  const resizeObserver = new ResizeObserver(schedule);
  if (article) resizeObserver.observe(article);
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
    resizeObserver.disconnect();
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
