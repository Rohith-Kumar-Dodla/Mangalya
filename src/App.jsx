import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Stats from "./components/Stats/Stats";
import WeddingTypes from "./components/WeddingTypes/WeddingTypes";
import Venues from "./components/Venues/Venues";
import Services from "./components/Services/Services";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import Testimonials from "./components/Testimonials/Testimonials";
import Gallery from "./components/Gallery/Gallery";
import FAQ from "./components/FAQ/FAQ";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Stats />
      <WeddingTypes />
      <Venues />
      <Services />
      <HowItWorks />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
