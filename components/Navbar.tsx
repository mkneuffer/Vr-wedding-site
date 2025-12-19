import React, { useState, useEffect } from 'react';
import { Menu, X, Glasses } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NavItem } from '../types';

const NAV_ITEMS: NavItem[] = [
  { label: 'Experience', href: '/experience' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On home page, nav is transparent until scroll. On other pages, it's always solid/darker text unless defined otherwise.
  // For consistency, let's keep the transparent-to-white behavior on Home, but maybe always white on others?
  // Let's stick to the elegant transparent overlay look for Home, and solid for others.
  
  const isTransparent = isHome && !isScrolled && !isMobileMenuOpen;
  
  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        !isTransparent ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <Glasses className={`w-6 h-6 transition-colors duration-300 ${!isTransparent ? 'text-stone-900' : 'text-white'}`} />
          <span className={`font-serif text-2xl font-semibold tracking-wide transition-colors duration-300 ${!isTransparent ? 'text-stone-900' : 'text-white'}`}>
            Eternity<span className="font-light italic">VR</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`font-sans text-xs tracking-widest uppercase hover:text-stone-400 transition-colors ${!isTransparent ? 'text-stone-900' : 'text-white'} ${location.pathname === item.href ? 'border-b border-stone-400 pb-1' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className={`px-6 py-2 border transition-all duration-300 font-sans text-xs tracking-widest uppercase ${
              !isTransparent 
                ? 'border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-stone-900'
            }`}
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-stone-900" />
          ) : (
            <Menu className={`w-6 h-6 ${!isTransparent ? 'text-stone-900' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-stone-100 shadow-lg py-8 px-6 flex flex-col space-y-6 animate-fade-in-down h-screen">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="font-serif text-xl text-stone-800 text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="w-full text-center py-3 bg-stone-900 text-white font-sans text-xs tracking-widest uppercase"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Inquire for Date
          </Link>
        </div>
      )}
    </nav>
  );
};