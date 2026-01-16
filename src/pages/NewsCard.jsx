import { useEffect } from "react";
import Wrapper from "../components/Wrapper";
import Loader from "../components/Loader";
import { useNewsContext } from "../context/NewsContext";

function NewsCard() {
  const { news, fetchData, loading, error } = useNewsContext();

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <Loader />;

  if (error) return <div className="text-center py-10 text-red-500 text-lg">{error}</div>;

  if (!news.length) return <div className="text-center py-10 text-cyan-400">No News found.</div>;

  return (
    <Wrapper>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 py-4">
        {news.map((articles) => {
          if (!articles.urlToImage) return null;
          return <Card key={articles.url} article={articles} />;
        })}
      </div>
    </Wrapper>
  );
}

const Card = ({ article }) => {

  const publishedDate = new Date(article.publishedAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="card bg-base-300 shadow-sm">
      <figure>
        <img
          src={article.urlToImage}
          alt={article?.title}
          className="w-full aspect-video object-contain"
          loading="lazy"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title line-clamp-2">{article?.title}</h2>
        <p className="line-clamp-3">{article.description}</p>
        <div className="flex justify-between items-center mt-4 text-[12px] text-base-content/60">
          <span>{article.source.name}</span>
          <span>{publishedDate}</span>
        </div>
        <div className="card-actions justify-end mt-4">
          <button
            onClick={() => window.open(article.url, "_blank", "noopener,noreferrer")}
            className="btn badge-outline btn-sm"
          >
            Read More <span className="text-[16px]"> → </span> 
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
