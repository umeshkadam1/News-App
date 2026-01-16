import Navbar from "./components/Navbar";
import CategoryButton from "./components/CategoryButton";
import NewsCard from "./pages/NewsCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <CategoryButton />
      <NewsCard />
      <Footer />
    </>
  );
}

export default App;
