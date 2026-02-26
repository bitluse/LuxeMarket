import { useState, useEffect, useRef } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const FeaturedCollection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { addToCart, setIsCartOpen } = useCart();

  const featuredProducts = products.slice(0, 8);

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
      id="shop"
      className="py-24 bg-luxe-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex items-end justify-between mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <p className="text-luxe-gold text-sm uppercase tracking-[0.2em] mb-3">
              Featured
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white">
              The Collection
            </h2>
          </div>
          <a
            href="#new-arrivals"
            className="hidden md:flex items-center gap-2 text-white/60 hover:text-luxe-gold transition-colors"
          >
            View All
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`group transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="luxe-card relative overflow-hidden">
                {/* Image */}
                <div className="img-zoom aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Quick Add Button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className="absolute bottom-4 left-4 right-4 py-3 bg-luxe-gold text-black text-sm uppercase tracking-wider font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={16} />
                  Add to Cart
                </button>

                {/* Badges */}
                {product.isNew && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-luxe-gold text-black text-xs uppercase tracking-wider">
                    New
                  </span>
                )}
                {product.isBestseller && !product.isNew && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-white text-black text-xs uppercase tracking-wider">
                    Bestseller
                  </span>
                )}
              </div>

              {/* Product Info */}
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

export default FeaturedCollection;
