import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import PropertyEnrollment from "./components/PropertyEnrollment";
import PropertyTypes from "./components/PropertyTypes";
import TrustVerification from "./components/TrustVerification";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <PropertyEnrollment />
      <PropertyTypes />
      <TrustVerification />
      <FAQ />
      <Contact />
      <Footer />
      
    </>
  );
}

export default App;