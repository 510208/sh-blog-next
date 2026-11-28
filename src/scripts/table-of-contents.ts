class ArticleToc extends HTMLElement {
  private controller?: AbortController;
  private frame = 0;
  private animation?: Animation;
  private targetOpen = false;

  connectedCallback() {
    if (this.controller) return;
    this.controller = new AbortController();
    const { signal } = this.controller;
    const details = this.querySelector("details");
    const summary = this.querySelector("summary");
    const panel = this.querySelector<HTMLElement>("nav");
    if (!details || !summary || !panel) return;
    this.targetOpen = details.open;
    summary.setAttribute("aria-expanded", String(details.open));

    const links = Array.from(
      this.querySelectorAll<HTMLAnchorElement>("[data-heading-slug]"),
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
      this.frame = 0;
      const top =
        (document.querySelector("header")?.getBoundingClientRect().bottom ??
          0) + 24;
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
      active?.classList.remove("active");
      active?.removeAttribute("aria-current");
      current?.classList.add("active");
      current?.setAttribute("aria-current", "location");
      active = current;
    };
    const schedule = () => {
      if (!this.frame) this.frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true, signal });
    window.addEventListener("resize", schedule, { passive: true, signal });
    window.addEventListener("hashchange", schedule, { signal });
    document.addEventListener("astro:page-load", schedule, { signal });
    document.fonts.ready.then(() => {
      if (this.isConnected) schedule();
    });
    schedule();

    summary.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        this.setOpen(!this.targetOpen);
      },
      { signal },
    );
    this.addEventListener(
      "click",
      (event) => {
        if (
          this.dataset.mobile === "true" &&
          event.target instanceof Element &&
          event.target.closest("a")
        ) {
          this.setOpen(false);
          summary.focus({ preventScroll: true });
        }
      },
      { signal },
    );
    document.addEventListener(
      "click",
      (event) => {
        if (
          this.dataset.mobile === "true" &&
          event.target instanceof Node &&
          !this.contains(event.target)
        )
          this.setOpen(false);
      },
      { signal },
    );
    document.addEventListener(
      "keydown",
      (event) => {
        if (
          event.key !== "Escape" ||
          this.dataset.mobile !== "true" ||
          !this.targetOpen
        )
          return;
        this.setOpen(false);
        summary.focus({ preventScroll: true });
      },
      { signal },
    );
  }

  private setOpen(open: boolean) {
    const details = this.querySelector("details");
    const panel = this.querySelector<HTMLElement>("nav");
    if (!details || !panel || open === this.targetOpen) return;
    this.targetOpen = open;
    // 收合前保留 details 的 open；動畫結束再隱藏，快速反向操作也不中斷畫面。
    const height = details.open ? panel.getBoundingClientRect().height : 0;
    const opacity = details.open ? getComputedStyle(panel).opacity : "0";
    this.animation?.cancel();
    details.open = true;
    panel.inert = !open;
    this.querySelector("summary")?.setAttribute("aria-expanded", String(open));
    const finish = () => {
      details.open = open;
      panel.inert = false;
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const fullHeight = panel.getBoundingClientRect().height;
    const animation = panel.animate(
      [
        { height: `${height}px`, opacity },
        { height: `${open ? fullHeight : 0}px`, opacity: open ? 1 : 0 },
      ],
      { duration: open ? 220 : 180, easing: "ease-out", fill: "both" },
    );
    this.animation = animation;
    animation.onfinish = () => {
      if (this.animation !== animation) return;
      finish();
      animation.cancel();
      this.animation = undefined;
    };
  }

  disconnectedCallback() {
    this.controller?.abort();
    this.controller = undefined;
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.animation?.cancel();
  }
}

if (!customElements.get("article-toc"))
  customElements.define("article-toc", ArticleToc);
export {};
