import { copy } from "../content";
import type { NewsArticle } from "../news";
import NewsCard from "./NewsCard";

export default function FeaturedNews({
  t,
  articles,
  title,
  showAllLink = false,
  featuredOnly = false,
}: {
  t: typeof copy.fr | typeof copy.en;
  articles: NewsArticle[];
  title: string;
  showAllLink?: boolean;
  featuredOnly?: boolean;
}) {
  const [featured, ...others] = articles;
  const featuredArticles = featuredOnly
    ? articles.filter((article) => article.featured)
    : featured
      ? [featured]
      : [];

  if (featuredArticles.length === 0) return null;

  return (
    <section className="container section featured-news" aria-labelledby="featured-news-title">
      <div className="featured-news-heading">
        <h2 id="featured-news-title">{title}</h2>
        {showAllLink && (
          <a className="see-more" href="/news">
            {t.allNewsTitle}
          </a>
        )}
      </div>
      <div className="featured-news-list">
        {featuredArticles.map((article) => (
          <NewsCard article={article} t={t} featured key={article.id} />
        ))}
      </div>
      {!featuredOnly && others.length > 0 && (
        <div className="news-card-grid">
          {others.map((article) => (
            <NewsCard article={article} t={t} key={article.id} />
          ))}
        </div>
      )}
    </section>
  );
}
