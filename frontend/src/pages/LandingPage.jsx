import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Vendors from "../components/VendorCategories";
import HowItWorks from "../components/HowItWorks";
import Themes from "../components/Themes";
import RealWeddings from "../components/RealWedding";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
export default function LandingPage() {
  return (
    <>
    <Navbar/>
      <Hero />
      <Features />
      <Vendors/>
      <HowItWorks/>
      <Themes/>
      <RealWeddings/>
      <Testimonials/>
      <Footer/>
    </>
  );
}