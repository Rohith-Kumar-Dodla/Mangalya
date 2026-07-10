import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero/Hero";

const Home = () => {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      <Navbar />
      <Hero />
    </main>
  );
};

export default Home;