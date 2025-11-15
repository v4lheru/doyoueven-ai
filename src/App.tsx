import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TechStack from './components/TechStack';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0A0E27]">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <TechStack />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
