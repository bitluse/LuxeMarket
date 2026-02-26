import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const Bestsellers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { addToCart, setIsCartOpen } = useCart();

  const bestsellers = products.filter((p) => p.isBestseller);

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

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, bestsellers.length - 4));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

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
      className="py-24 bg-luxe-charcoal overflow-hidden"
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
              Most Loved
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white">
              Bestsellers
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="p-3 border border-white/20 text-white hover:border-luxe-gold hover:text-luxe-gold disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentIndex >= bestsellers.length - 4}
              className="p-3 border border-white/20 text-white hover:border-luxe-gold hover:text-luxe-gold disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (280 + 24)}px)`,
            }}
          >
            {bestsellers.map((product) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-[280px] group"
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

                  <span className="absolute top-3 left-3 px-3 py-1 bg-white text-black text-xs uppercase tracking-wider">
                    Bestseller
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-white font-medium mb-1 group-hover:text-luxe-gold transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-white/50">
                    ${product.price.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
