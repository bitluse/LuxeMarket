import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    Shop: ['All Products', 'New Arrivals', 'Bestsellers', 'Collections', 'Sale'],
    Company: ['About Us', 'Careers', 'Press', 'Sustainability', 'Affiliates'],
    Support: ['Contact Us', 'FAQs', 'Shipping', 'Returns', 'Track Order'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
  };

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-luxe-charcoal border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="font-display text-2xl text-white tracking-wide mb-6 block">
              Luxe<span className="text-luxe-gold">Market</span>
            </a>
            <p className="text-white/50 text-sm mb-6 max-w-xs">
              Curated pieces for elevated living. Quality, craftsmanship, and timeless design.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 border border-white/10 flex items-center justify-center text-white/50 hover:text-luxe-gold hover:border-luxe-gold transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-medium text-sm uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link, i) => (
                  <li key={i}>
                    <a
                      href="#"
                      className="text-white/50 text-sm hover:text-luxe-gold transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © By BitLuse {new Date().getFullYear()} - LuxeMarket. All rights reserved.
          </p>
          
          {/* Payment Methods */}
          <div className="flex items-center gap-4">
            <span className="text-white/30 text-xs uppercase tracking-wider">
              We Accept
            </span>
            <div className="flex gap-2">
              {['Visa', 'Mastercard', 'Amex', 'PayPal'].map((method) => (
                <div
                  key={method}
                  className="px-3 py-1.5 bg-white/5 border border-white/10 text-white/40 text-xs"
                >
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
