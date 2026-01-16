import { useNewsContext } from "../context/NewsContext";
import Loader from "../components/Loader";
import { useEffect } from "react";

const TopHeadlineSlider = ({ isOpen, onClose }) => {
  const { news, fetchData, loading } = useNewsContext();

  useEffect(() => {
    if (isOpen) {
      fetchData("/top-headlines?country=us");
    }
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/40 z-30"></div>}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-base-200 z-40 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="font-semibold text-lg">Top Headlines</h2>
          <button onClick={onClose} className="btn btn-sm btn-ghost">
            ❌
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto h-full">
          {loading && <Loader />}

          {!loading &&
            news.map((article) => (
              <div key={article.url} className="border-b pb-3 last:border-none">
                <h3 className="text-sm font-medium line-clamp-2">
                  {article.title}
                </h3>
                <button
                  onClick={() => window.open(article.url, "_blank")}
                  className="text-xs text-primary mt-1 cursor-pointer"
                >
                  Read more
                </button>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default TopHeadlineSlider;
