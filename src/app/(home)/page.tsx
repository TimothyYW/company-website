import Navbar from "@/components/Navbar";
import BlogList from "./components/BlogList";
import Jumbotron from "./components/Jumbotron";
import AboutUs from "./components/AboutUs";
import TeamPage from "./components/TeamPage";
import Products from "./components/Products";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Jumbotron />
      <AboutUs />
      <TeamPage />
      <Products />
      <BlogList />
    </div>
  );
};

export default Home;
