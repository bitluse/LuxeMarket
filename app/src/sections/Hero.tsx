import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Image zoom animation
    if (imageRef.current) {
      imageRef.current.style.transform = 'scale(1.1)';
      setTimeout(() => {
        if (imageRef.current) {
          imageRef.current.style.transition = 'transform 2s ease-out';
          imageRef.current.style.transform = 'scale(1)';
        }
      }, 100);
    }

    // Content fade in
    const children = contentRef.current?.children;
    if (children) {
      Array.from(children).forEach((child, index) => {
        (child as HTMLElement).style.opacity = '0';
        (child as HTMLElement).style.transform = 'translateY(30px)';
        setTimeout(() => {
          (child as HTMLElement).style.transition = 'all 1s ease-out';
          (child as HTMLElement).style.opacity = '1';
          (child as HTMLElement).style.transform = 'translateY(0)';
        }, 500 + index * 200);
      });
    }
  }, []);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrollY = window.scrollY;
        imageRef.current.style.transform = `translateY(${scrollY * 0.3}px) scale(1)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/images/hero.jpg"
          alt="LuxeMarket Hero"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-luxe-black/40 via-luxe-black/20 to-luxe-black" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4"
      >
        <p className="text-luxe-gold text-sm uppercase tracking-[0.3em] mb-6">
          Curated Living
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 max-w-4xl">
          Elevate Your Everyday
        </h1>
        <p className="text-white/60 text-lg md:text-xl max-w-xl mb-10">
          Discover pieces that transform your space into a sanctuary of refined elegance.
        </p>
        <a href="#shop" className="btn-primary">
          Explore Collection
        </a>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
