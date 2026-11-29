export interface TocHeading {
  depth: number;
  slug: string;
  text: string;
}

export interface TocItem extends TocHeading {
  children: TocItem[];
}

export function buildTocTree(headings: TocHeading[]): TocItem[] {
  const roots: TocItem[] = [];
  const parents: TocItem[] = [];

  for (const heading of headings) {
    const item: TocItem = { ...heading, children: [] };
    // 標題可能跳級，直接接到最近的較淺標題，避免產生空白層級。
    while (parents.length && parents.at(-1)!.depth >= item.depth) {
      parents.pop();
    }
    const parent = parents.at(-1);
    (parent ? parent.children : roots).push(item);
    parents.push(item);
  }

  return roots;
}
