export type Article = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  readTime: string;
  category: string;
  body: { heading: string; paragraphs: string[] }[];
};

/** Sample articles are not published. Public news lives in src/lib/news.ts. */
export const articles: Article[] = [];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
