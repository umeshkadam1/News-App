import { createContext, useContext, useState } from "react";
import axiosInstance from "../config/axiosInstance";

const NewsContext = createContext();

const NewsContextProvider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, seError] = useState(null);

  async function fetchData(url = "/everything?q=india") {
    setLoading(true);
    seError(null);

    try {
      const responseData = await axiosInstance.get(
        `${url}&apiKey=${import.meta.env.VITE_API_KEY}`
      );

      // console.log(responseData.data.articles);
      setNews(responseData?.data?.articles || []);
    } catch (error) {
      console.error("API Error: ",error);
      seError("Failed to load news. Please try again.");
      setNews([]);
    } finally {
      setLoading(false);
    }
  }

  const value = {
    news,
    setNews,
    fetchData,
    loading,
    error,
  };

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
};

const useNewsContext = () => {
  const context = useContext(NewsContext);

  if (!context) {
    throw new Error("useNewsContext must be used within a NewsContextProvider");
  }

  return context;
};

export { NewsContextProvider, useNewsContext };
