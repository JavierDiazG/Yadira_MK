import React from 'react';
import { Instagram, Facebook, Twitter, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-silver/30 border-t border-brand-silver text-brand-darkSilver pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Brand */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-2xl font-black text-brand-black tracking-tighter">YADIRA<span className="text-brand-pink">_MK</span></h3>
            <p className="text-sm font-light leading-relaxed max-w-md">
              Tu Consultora de Belleza Independiente dedicada. Entregando confianza, color y cuidado directamente a tu puerta.
            </p>
          </div>
          
          {/* Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-brand-black uppercase tracking-widest mb-6">Navegación</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#home-shop" className="hover:text-brand-pink transition-colors flex items-center gap-1 group">Comprar Favoritos <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity"/></a></li>
              <li><a href="#about-section" className="hover:text-brand-pink transition-colors flex items-center gap-1 group">Sobre Yadira <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity"/></a></li>
              <li><a href="#" className="hover:text-brand-pink transition-colors flex items-center gap-1 group">Tips de Belleza <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity"/></a></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
             <h4 className="text-xs font-bold text-brand-black uppercase tracking-widest mb-6">Social</h4>
             <div className="flex space-x-4 mb-8">
               <a href="#" className="p-3 bg-white border border-brand-silver rounded-full hover:bg-brand-black hover:text-white transition-all duration-300">
                 <Instagram size={18} />
               </a>
               <a href="#" className="p-3 bg-white border border-brand-silver rounded-full hover:bg-brand-black hover:text-white transition-all duration-300">
                 <Facebook size={18} />
               </a>
               <a href="#" className="p-3 bg-white border border-brand-silver rounded-full hover:bg-brand-black hover:text-white transition-all duration-300">
                 <Twitter size={18} />
               </a>
             </div>
             <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-brand-silver rounded-full">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
               <span className="text-xs font-bold">Consultas: Abiertas</span>
             </div>
          </div>
        </div>
        
        <div className="border-t border-brand-silver pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Yadira_MK. Consultora de Belleza Independiente.</p>
          <div className="flex gap-6 mt-4 md:mt-0 font-bold">
            <a href="#" className="hover:text-brand-pink">Privacidad</a>
            <a href="#" className="hover:text-brand-pink">Contacto</a>
            <a href="#" className="hover:text-brand-pink">Envíos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;