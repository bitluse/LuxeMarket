import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-luxe-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`max-w-2xl mx-auto text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-luxe-gold text-sm uppercase tracking-[0.2em] mb-4">
            Stay Connected
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
            Join the Inner Circle
          </h2>
          <p className="text-white/60 mb-10">
            Subscribe to receive early access to new collections, exclusive offers,
            and curated stories from the world of design.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-6 py-4 bg-luxe-charcoal border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-luxe-gold transition-colors"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitted}
              className="btn-primary flex items-center justify-center gap-2 min-w-[160px]"
            >
              {isSubmitted ? (
                <>
                  <Check size={18} />
                  Subscribed
                </>
              ) : (
                <>
                  Subscribe
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="text-white/30 text-xs mt-4">
            By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
