import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CallToAction from "./components/CallToAction";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-['DM_Sans'] antialiased">
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <Process />
      <Services />
      <Testimonials />
      <FAQ />
      <CallToAction />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
