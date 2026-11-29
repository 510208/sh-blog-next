export interface SeriesDefinition {
  slug: string;
  title: string;
  description: string;
  heroImage?: string;
  intro?: string;
  posts: string[];
  tags?: string[];
  draft?: boolean;
}
