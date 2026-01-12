import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Zap } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Leistungen', href: '#services' },
    { name: 'Karriere', href: '#career' },
    { name: 'Standort', href: '#location' },
    { name: 'Projektanfrage', href: '#inquiry' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-brand-dark/95 backdrop-blur-md border-white/10 py-4 shadow-xl' 
          : 'bg-transparent border-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className={`p-2.5 rounded transition-colors duration-300 ${isScrolled ? 'bg-brand-accent' : 'bg-white/10 group-hover:bg-brand-accent'}`}>
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-wider text-white">
                ELEKTRO ILLING
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gray-400">
                Heidelberg
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium uppercase tracking-widest text-gray-300 hover:text-brand-accent transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="tel:+496221165551" 
              className="flex items-center gap-3 px-6 py-2.5 rounded-sm border border-brand-accent/30 text-brand-accent hover:bg-brand-accent hover:text-white transition-all duration-300"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm font-bold tracking-wider">06221 / 16 55 51</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-md transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-dark absolute top-full left-0 w-full border-t border-gray-800 shadow-2xl">
          <div className="flex flex-col px-6 py-8 space-y-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-200 hover:text-brand-accent text-lg font-serif font-medium border-b border-gray-800 pb-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;