import React from 'react';
import { Glasses, Instagram, Facebook, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => (
  <footer className="bg-stone-900 text-white py-16">
    <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center space-y-8">
      <Link to="/" className="flex items-center space-x-2">
        <Glasses className="w-8 h-8 text-stone-400" />
        <span className="font-serif text-3xl">Eternity<span className="italic font-light text-stone-400">VR</span></span>
      </Link>
      
      <div className="flex space-x-8">
        <a href="#" className="hover:text-stone-400 transition-colors"><Instagram className="w-5 h-5" /></a>
        <a href="#" className="hover:text-stone-400 transition-colors"><Facebook className="w-5 h-5" /></a>
        <a href="#" className="hover:text-stone-400 transition-colors"><Mail className="w-5 h-5" /></a>
      </div>

      <div className="flex gap-6 font-sans text-xs tracking-widest uppercase text-stone-400">
        <Link to="/experience" className="hover:text-white transition-colors">Experience</Link>
        <Link to="/services" className="hover:text-white transition-colors">Services</Link>
        <Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
        <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
      </div>

      <div className="h-px w-24 bg-stone-800"></div>

      <div className="text-stone-500 text-xs font-sans tracking-widest uppercase">
        <p>&copy; {new Date().getFullYear()} Eternity VR Wedding Videography.</p>
        <p className="mt-2">New York • Paris • Lake Como</p>
      </div>
    </div>
  </footer>
);