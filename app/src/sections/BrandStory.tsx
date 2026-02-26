import { useEffect, useRef, useState } from 'react';

const BrandStory = () => {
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
      id="about"
      className="py-24 bg-luxe-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="/images/hero.jpg"
                alt="LuxeMarket Story"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-luxe-gold/30" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-luxe-gold/10" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p
              className={`text-luxe-gold text-sm uppercase tracking-[0.2em] mb-4 transition-all duration-700 delay-200 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              Our Story
            </p>
            <h2
              className={`font-display text-4xl md:text-5xl text-white mb-8 transition-all duration-700 delay-300 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              Crafted with Intention
            </h2>
            <div
              className={`space-y-6 text-white/60 leading-relaxed transition-all duration-700 delay-400 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <p>
                LuxeMarket was born from a simple belief: that the objects we surround
                ourselves with should inspire, comfort, and elevate our daily lives.
                We curate each piece with meticulous attention to craftsmanship,
                sustainability, and timeless design.
              </p>
              <p>
                From the artisan workshops of Italy to the ateliers of Japan, we seek
                out makers who share our passion for excellence. Every item in our
                collection tells a story of dedication, skill, and the pursuit of
                beauty.
              </p>
              <p>
                We believe in quality over quantity, in pieces that grow more
                beautiful with time, and in the transformative power of thoughtful
                design. This is curated living.
              </p>
            </div>

            {/* Signature */}
            <div
              className={`mt-10 pt-8 border-t border-white/10 transition-all duration-700 delay-500 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <p className="font-display text-2xl text-luxe-gold italic">
                "Quality is never an accident"
              </p>
              <p className="text-white/40 text-sm mt-2">
                — The LuxeMarket Team
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
