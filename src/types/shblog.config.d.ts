import type { LucideIcon } from "lucide-react";
import type { InputPosition, Mapping } from "@giscus/react";
import type * as SimpleIcons from "simple-icons-astro";

// 定義支援的語言類型
type SupportedLanguage = "en" | "zh_tw";

interface NavLink {
  title: string;
  href: string;
  icon: LucideIcon;
}

interface AuthorLink {
  icon: keyof typeof SimpleIcons | string;
  to: string;
  label: string;
}

interface Author {
  name: string;
  bio: string;
  email: string;
  avatarUrl: string;
  links: AuthorLink[];
}

interface NavBar {
  links: NavLink[];
}

interface FriendLink {
  title: string;
  imgUrl: string;
  desc: string;
  siteUrl: string;
  tags: string[];
}

interface GiscusConfig {
  repo: `${string}/${string}`;
  repoId: string;
  category: string;
  categoryId: string;
  mapping: Mapping;
  strict: "0" | "1" | undefined;
  reactionsEnabled: "0" | "1" | undefined;
  emitMetadata: "0" | "1" | undefined;
  inputPosition: InputPosition;
  theme: string;
  lang: string;
}

interface UtterancesConfig {
  repo: `${string}/${string}`;
  issueTerm: "pathname" | "url" | "title" | "og:title";
  label: string;
  theme:
    | "boxy-light"
    | "dark-blue"
    | "github-dark-orange"
    | "github-dark"
    | "github-light"
    | "gruvbox-dark"
    | "icy-dark"
    | "photon-dark"
    | string;
}

interface Behavior {
  mermaid: {
    enable: boolean;
    theme: "default" | "dark" | "forest" | "neutral" | "base";
    securityLevel: "strict" | "loose" | "antiscript" | "sandbox";
    htmlLabels: boolean;
  };
  katex: {
    enable: boolean;
    throwOnError: boolean;
    strict: "ignore" | "warn" | "error";
    trust: boolean;
    output: "html" | "mathml" | "htmlAndMathml";
    macros: Record<string, string>;
  };
  commentConfig: {
    enableComment: "None" | "Giscus" | "Utterances";
    giscusConfig: GiscusConfig;
    utterancesConfig: UtterancesConfig;
  };
  enableGTM: boolean;
  gtmConfig: {
    googleTagManagerId: string;
  };
  enable404EasterEgg: boolean;
  tableOfContents: {
    enable: boolean;
    highlight: "first" | "all" | "none";
    minDepth: number;
    maxDepth: number;
    expandDepth: -1 | 1 | 2 | 3 | 4 | 5 | 6;
  };
  // panguConfig: {
  //   enable: boolean;
  //   excludeHtmlTags: string[];
  // };
  rss: {
    enable: boolean;
    protectContent: boolean;
    enableStylesheet: boolean;
  };
}

interface Style {
  heroImage: {
    src: string;
    from: number;
    to: number;
    method: "mask" | "overlay";
  };
  defaultPostImage: string;
  postsPerPage: number;
  titleSeparator: string;

  /**
   * @deprecated This property is deprecated and will be removed in future versions. Now this is always enabled to provide a smoother user experience. Please remove this property from your configuration.
   */
  enableTransitions: boolean;

  enableRecentPosts: boolean;
}

interface TimeGreeting {
  begin?: number;
  finish?: number;
  text: string;
}

interface FooterLink {
  // 填寫 SocialLinks.astro 的 iconMap 名稱，或自訂圖片的網址與根目錄路徑。
  socialMedia: string;
  url: string;
}

interface PagesConfigItem {
  title: string;
  subTitle: string;
  heroImage: string;
}

interface PageConfig {
  home: {
    title: string;
    heroImage: string;
    greetings: TimeGreeting[];
  };
  blog: PagesConfigItem;
  series: PagesConfigItem;
  other: {
    [key: string]: PagesConfigItem;
  };
}

interface ShBlogConfig {
  title: string;
  description: string;
  lang: string;
  siteLang: SupportedLanguage;
  favicon: string;

  pages: PageConfig;
  style: Style;
  author: Author;
  navBar: NavBar;
  friendLinks: FriendLink[];
  behavior: Behavior;
  footer: {
    description: string;
    links: FooterLink[];
    copyright: {
      text: string;
      url?: string;
      yearUpdateStrategy: "fixed" | "auto" | number;
    };
    countryEmoji: string;
  };
}

declare const config: ShBlogConfig;

export type {
  ShBlogConfig,
  NavLink,
  Author,
  AuthorLink,
  NavBar,
  FriendLink,
  GiscusConfig,
  UtterancesConfig,
  Behavior,
  Style,
  TimeGreeting,
  FooterLink,
  PagesConfigItem,
  PageConfig,
  SupportedLanguage,
};

export default config;
