import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, Search, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (view: 'HOME' | 'CATALOG') => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'Hero', label: 'Inicio' },
    { id: 'About', label: 'Sobre Mí' },
    { id: 'Catalog', label: 'Catálogo' }
  ];

  const handleNavClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (targetId === 'Catalog') {
      onNavigate('CATALOG');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetId === 'About') {
        onNavigate('HOME');
        setTimeout(() => {
          const element = document.getElementById('about-section');
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else {
      onNavigate('HOME');
      setTimeout(() => {
        const element = document.getElementById('hero');
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  // Custom Logo Component for reusability/icons
  const YadiraLogo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background shape - perfect for App Icon */}
      <rect width="100" height="100" rx="28" fill="#db2777" />
      
      {/* Stylized Y Monogram */}
      <path 
        d="M32 32 L50 58 L68 32" 
        stroke="white" 
        strokeWidth="10" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <line 
        x1="50" y1="58" x2="50" y2="80" 
        stroke="white" 
        strokeWidth="10" 
        strokeLinecap="round"
      />
      
      {/* Decorative MK Dot */}
      <circle cx="75" cy="75" r="5" fill="#f0abfc" />
    </svg>
  );

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-xl border-brand-silver shadow-sm' 
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 lg:hidden transition-colors ${scrolled ? 'text-black' : 'text-white'}`}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
            
          {/* Brand / Logo */}
          <button onClick={() => onNavigate('HOME')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 shadow-lg group-hover:scale-105 transition-transform duration-300">
               <YadiraLogo className="w-full h-full" />
            </div>
            <span className={`font-sans text-xl font-black tracking-tight transition-colors ${scrolled ? 'text-black' : 'text-white'}`}>
              YADIRA<span className="text-brand-pink">_MK</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-xs font-bold uppercase tracking-widest hover:text-brand-pink transition-colors ${scrolled ? 'text-brand-black' : 'text-white'}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('CATALOG')}
              className={`p-2 transition-colors hover:text-brand-pink ${scrolled ? 'text-brand-black' : 'text-white'}`}
            >
              <Search size={20} strokeWidth={2} />
            </button>
            <button 
              onClick={onOpenCart}
              className={`relative p-2 transition-colors hover:text-brand-pink group ${scrolled ? 'text-brand-black' : 'text-white'}`}
            >
              <ShoppingBag size={20} strokeWidth={2} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-brand-pink rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 z-40 bg-brand-white transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`} style={{top: '80px'}}>
         <nav className="flex flex-col p-8 space-y-8">
            {navItems.map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="text-3xl font-serif italic text-brand-black hover:text-brand-pink transition-colors"
              >
                {item.label}
              </a>
            ))}
         </nav>
      </div>
    </header>
  );
};

export default Header;