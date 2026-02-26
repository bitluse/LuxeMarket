import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 'home',
    name: 'Home',
    description: 'Curated pieces for elevated living spaces',
    image: '/images/category-home.jpg',
  },
  {
    id: 'fashion',
    name: 'Fashion',
    description: 'Timeless style for the modern individual',
    image: '/images/category-fashion.jpg',
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    description: 'Essentials for everyday elegance',
    image: '/images/category-lifestyle.jpg',
  },
];

const CategoryShowcase = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="py-24 bg-luxe-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-luxe-gold text-sm uppercase tracking-[0.2em] mb-3">
            Browse
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Shop by Category
          </h2>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <a
              key={category.id}
              href="#shop"
              className={`group relative overflow-hidden aspect-[3/4] transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxe-black via-luxe-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="font-display text-3xl text-white mb-2 group-hover:text-luxe-gold transition-colors">
                  {category.name}
                </h3>
                <p className="text-white/60 text-sm mb-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  {category.description}
                </p>
                <span className="inline-flex items-center gap-2 text-luxe-gold text-sm uppercase tracking-wider opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  Explore
                  <ArrowRight size={16} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
