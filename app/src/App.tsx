import { CartProvider } from './context/CartContext';
import Navigation from './components/Navigation';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

// Sections
import Hero from './sections/Hero';
import FeaturedCollection from './sections/FeaturedCollection';
import NewArrivals from './sections/NewArrivals';
import CategoryShowcase from './sections/CategoryShowcase';
import Bestsellers from './sections/Bestsellers';
import BrandStory from './sections/BrandStory';
import Testimonials from './sections/Testimonials';
import Newsletter from './sections/Newsletter';

import './App.css';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-luxe-black">
        <Navigation />
        <CartDrawer />
        
        <main>
          <Hero />
          <FeaturedCollection />
          <CategoryShowcase />
          <NewArrivals />
          <Bestsellers />
          <BrandStory />
          <Testimonials />
          <Newsletter />
        </main>
        
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
