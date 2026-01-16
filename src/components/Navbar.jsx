import { useState, useRef } from "react";
import { useNewsContext } from "../context/NewsContext";
import Wrapper from "./Wrapper";
import TopHeadlineSlider from "./TopHeadlineSlider";

const Navbar = () => {
  // const { setNews, fetchData } = useNewsContext();
  const { fetchData } = useNewsContext();
  const [openSidebar, setOpenSidebar] = useState(false);

  // let timerId = null;
  let timerIdRef = useRef(null);

  function handleInput(e) {
    // const searchValue = e.target.value;
    const searchValue = e.target.value.trim();

    // clearTimeout(timerId);
    clearTimeout(timerIdRef.current);

    // if (!searchValue) return;

    if (!searchValue) {
      fetchData();
      return;
    }

    // timerId = setTimeout(async () => {
    //   const searchData = await fetchData(`/everything?q=${searchValue}`);
    //   setNews(searchData.data.articles);
    // }, 1500);

    timerIdRef.current = setTimeout(() => {
      fetchData(`/everything?q=${searchValue}`);
    }, 1500);
  }

  return (
    <>
      <div className="bg-base-300 sticky top-0 z-20 shadow-md">
        <Wrapper>
          <div className="navbar shadow-sm">
            <div className="flex-1">
              <a className="btn btn-ghost text-xl">UK News App</a>
            </div>
            <div className="flex gap-5 max-sm:gap-3">
              <input
                type="text"
                onChange={handleInput}
                placeholder="Search News.."
                className="input input-bordered w-24 md:w-auto"
              />

              <button
                onClick={() => setOpenSidebar(true)}
                className="btn btn-ghost btn-circle"
              >
                <div className="indicator">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {" "}
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                    />{" "}
                  </svg>
                  <span className="badge badge-xs badge-primary indicator-item"></span>
                </div>
              </button>
            </div>
          </div>
        </Wrapper>
      </div>

      {/* Sidebar */}

      <TopHeadlineSlider
        isOpen={openSidebar}
        onClose={() => setOpenSidebar(false)}
      />
    </>
  );
};

export default Navbar;
