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
      <Products />
      <TeamPage />
      <BlogList />

      <footer className="border-t bg-gray-900 py-10 text-white">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-1 font-semibold text-lg">Grestelina Hospital</p>
          <p className="mb-4 text-sm text-gray-400">
            Jl. Sultan Alauddin, Makassar, South Sulawesi, Indonesia
          </p>
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Grestelina Hospital. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
