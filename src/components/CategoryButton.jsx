import { useNewsContext } from "../context/NewsContext";
import Wrapper from "./Wrapper";

function CategoryButton() {
  // const { setNews, fetchData} = useNewsContext();
  const { fetchData } = useNewsContext();

  const categories = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
  ];

  //  async function handleCategoryButton(e) {
  //     const category = e.target.value;
  //     const categoryData = await fetchData(`/everything?q=${category}`);

  //     setNews(categoryData.data.articles);
  //   }

  return (
    <div className="sticky top-16 z-10 py-3">
      <Wrapper>
        <div className="max-w-full w-fit m-auto flex overflow-x-auto px-9 scrollbar-none gap-5 bg-base-200 py-3 rounded-lg">
          {categories.map((category) => (
            <button
              // onClick={handleCategoryButton}
              onClick={() => fetchData(`/everything?q=${category}`)}
              key={category}
              // value={category}
              className="btn btn-primary"
            >
              {category}
            </button>
          ))}
        </div>
      </Wrapper>
    </div>
  );
}

export default CategoryButton;
