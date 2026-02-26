import { useState, useEffect, useRef } from 'react';
import { ShoppingBag } from 'lucide-react';
import { products, categories } from '../data/products';
import { useCart } from '../context/CartContext';

const NewArrivals = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { addToCart, setIsCartOpen } = useCart();

  const newProducts = products.filter((p) => p.isNew || p.isBestseller);

  const filteredProducts =
    activeCategory === 'all'
      ? newProducts
      : newProducts.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setIsCartOpen(true);
  };

  return (
    <section
      ref={sectionRef}
      id="new-arrivals"
      className="py-24 bg-luxe-charcoal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-luxe-gold text-sm uppercase tracking-[0.2em] mb-3">
            Just In
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-8">
            New Arrivals
          </h2>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 text-sm uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-luxe-gold text-black'
                    : 'bg-transparent text-white/60 border border-white/20 hover:border-luxe-gold hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="luxe-card relative overflow-hidden">
                <div className="img-zoom aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="absolute bottom-4 left-4 right-4 py-3 bg-luxe-gold text-black text-sm uppercase tracking-wider font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={16} />
                  Add to Cart
                </button>

                {product.isNew && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-luxe-gold text-black text-xs uppercase tracking-wider">
                    New
                  </span>
                )}
              </div>

              <div className="mt-4">
                <h3 className="text-white font-medium mb-1 group-hover:text-luxe-gold transition-colors">
                  {product.name}
                </h3>
                <p className="text-white/50">${product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
