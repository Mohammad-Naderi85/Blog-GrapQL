import Authors from "../components/homePage/Authors";
import HeroSection from "../components/homePage/HeroSection";


const HomePage = () => {
  return (
    <main className="max-w-7xl mx-auto px-5">
      <HeroSection />
      <Authors />
    </main>
  );
};

export default HomePage;