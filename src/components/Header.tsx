import { useState } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Products', href: '#products' },
    { name: 'Bulk Orders', href: '#bulk' },
    { name: 'Why Paper', href: '#why' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b-2 border-ink/10 paper-texture select-none">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Brand Stamp & Name */}
        <div className="flex items-center gap-3">
          {/* Circular Rotated SPK Stamp */}
          <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border-2 border-dashed border-stamp-red text-stamp-red font-serif font-bold text-lg -rotate-12 bg-cream shadow-sm tracking-wider select-none">
            SPK
          </div>
          <div>
            <h1 className="font-serif font-bold text-xl md:text-2xl text-ink leading-none">
              SPK Paper Bags
            </h1>
            <p className="font-mono text-[10px] md:text-xs text-ink/70 mt-0.5 tracking-tight">
              Basavapatna · Hassan Dist.
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-sans font-medium text-sm text-ink/80">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="hover:text-moss transition-colors duration-150 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-moss hover:after:w-full after:transition-all after:duration-150"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Call to Action Button */}
        <div className="hidden sm:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-moss hover:bg-moss-dark text-cream font-serif font-semibold text-sm py-2 px-4 rounded border-2 border-ink shadow-[2.5px_2.5px_0px_0px_#2b2118] hover:shadow-[1.5px_1.5px_0px_0px_#2b2118] hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2.5px] active:translate-y-[2.5px] active:shadow-none transition-all duration-150"
          >
            <PhoneCall className="w-4 h-4" />
            Get a Quote
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-1.5 text-ink hover:text-moss focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t-2 border-ink/10 bg-cream py-4 px-6 flex flex-col gap-4 shadow-inner">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-serif font-semibold text-lg text-ink hover:text-moss py-1 border-b border-ink/5"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="text-center bg-moss hover:bg-moss-dark text-cream font-serif font-semibold py-2.5 px-4 rounded border-2 border-ink shadow-[3px_3px_0px_0px_#2b2118]"
          >
            Get a Quote
          </a>
        </div>
      )}
    </header>
  );
}
