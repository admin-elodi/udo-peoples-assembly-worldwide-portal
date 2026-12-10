// src/components/layout/Header.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, X, ArrowRight } from 'lucide-react';
import BillBoard from '@components/sections/BillBoard';

const navLinks = [
  { label: 'Home' },
  { label: 'Collectors' },
  { label: 'Artists' },
  { label: 'Exhibitions' },
  { label: 'Galleries' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-canvas text-ink w-full relative">
      
      {/* MOBILE TOP BAR */}
      <div className="md:hidden flex items-center justify-between px-4 h-16 border-b border-oar-border relative z-50 bg-canvas">
        <button className="p-2 text-gray-500 hover:text-ink transition-colors">
          <Search size={22} strokeWidth={2} />
        </button>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-ink hover:text-ochre transition-colors"
        >
          {isMobileMenuOpen ? <X size={28} strokeWidth={2.5} /> : <Menu size={28} strokeWidth={2.5} />}
        </button>
      </div>

      {/* DESKTOP TOP BAR */}
      <div className="hidden md:flex justify-end px-8 pt-6 max-w-[1500px] mx-auto w-full">
         <button className="p-2 text-gray-400 hover:text-ink transition-colors">
          <Search size={20} strokeWidth={2} />
        </button>
      </div>

      {/* BRAND NAME */}
      <div className="max-w-[1500px] mx-auto px-4 md:px-6 pt-4 pb-8 md:pt-2 md:pb-6 flex justify-center w-full relative z-10">
        <Link 
          to="/" 
          className="font-semibold font-serif text-[20px] sm:text-2xl md:text-4xl lg:text-5xl tracking-[0.2em] sm:tracking-[0.3em] uppercase text-center w-full hover:text-ochre transition-colors duration-300"
        >
          Organic Art Reviews
        </Link>
      </div>

      {/* DESKTOP NAVIGATION */}
      <nav className="hidden md:flex max-w-7xl mx-auto px-6 pb-6 items-center justify-center gap-12 text-sm font-medium uppercase tracking-[0.15em] text-gray-500 relative z-10">
        {navLinks.map((link, i) => (
          <span 
            key={i} 
            className="cursor-not-allowed pb-1 border-b border-transparent"
          >
            {link.label}
          </span>
        ))}
      </nav>

      {/* BILLBOARD */}
      <div className="w-full relative z-10">
        <BillBoard />
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-canvas z-40 flex flex-col pt-12 px-8 h-screen animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-10 mt-10">
            {navLinks.map((link, i) => (
              <div 
                key={i} 
                className="group flex items-center justify-between border-b border-oar-border pb-4 text-gray-400 cursor-not-allowed"
              >
                <span className="font-serif text-3xl md:text-4xl">{link.label}</span>
                <ArrowRight size={24} className="opacity-0 -translate-x-4" />
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}