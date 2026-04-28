import Navbar from './components/Layout/Navbar';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import Stats from './components/Stats/Stats';
import Methodology from './components/Methodology/Methodology';
import Footer from './components/Layout/Footer';

/**
 * Root application component.
 * Composes all page sections in their visual order.
 */
const App = () => (
  <div className="bg-white text-slate-900 overflow-x-hidden">
    <Navbar />
    <Hero />
    <Services />
    <Stats />
    <Methodology />
    <Footer />
  </div>
);

export default App;
