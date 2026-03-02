import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS, CURRENCY_SYMBOL } from '../constants';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';

interface HomeShopProps {
  onAddToCart: (product: Product) => void;
  onViewAll: () => void;
}

const HomeShop: React.FC<HomeShopProps> = ({ onAddToCart, onViewAll }) => {
  // Mock a "Featured" product that is visually distinct
  const featuredProduct = PRODUCTS[3]; // Midnight Bloom
  const bestsellers = PRODUCTS.slice(0, 4);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <span className="text-brand-pink text-xs font-bold tracking-widest uppercase">Curado Para Ti</span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-black tracking-tight mt-2">
            Destacado de Temporada
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-pink to-brand-neon mt-4"></div>
        </div>

        {/* 1. Big Horizontal Featured Product */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden bg-brand-black text-white mb-24 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
             {/* Image Side */}
             <div className="relative h-full min-h-[300px] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=1000" 
                  alt="Featured Collection" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 to-transparent lg:bg-gradient-to-r" />
             </div>

             {/* Content Side */}
             <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16 bg-brand-black">
                <div className="flex items-center gap-2 mb-4 text-brand-neon">
                  <Star fill="currentColor" size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">Selección de la Editora</span>
                </div>
                
                <h3 className="text-4xl md:text-5xl font-serif italic mb-6">Luminiscencia de Medianoche</h3>
                <p className="text-gray-300 text-lg font-light leading-relaxed mb-8 max-w-md">
                  Nuestra fragancia más nueva captura la esencia de una ciudad vibrante al anochecer. 
                  Notas de bayas oscuras, violeta eléctrica y orquídea de vainilla.
                </p>

                <div className="flex items-center gap-6">
                  <button 
                    onClick={() => onAddToCart(featuredProduct)}
                    className="px-8 py-4 bg-white text-brand-black font-bold uppercase tracking-widest hover:bg-brand-neon transition-colors"
                  >
                    Agregar — {CURRENCY_SYMBOL}{featuredProduct.price}
                  </button>
                  <button 
                    onClick={onViewAll}
                    className="text-sm font-bold uppercase tracking-widest text-white hover:text-brand-neon underline underline-offset-4"
                  >
                    Ver Detalles
                  </button>
                </div>
             </div>
          </div>
        </motion.div>

        {/* 2. Bestsellers Grid */}
        <div className="flex justify-between items-end mb-10">
          <h3 className="text-2xl font-bold text-brand-black">Más Vendidos</h3>
          <button 
            onClick={onViewAll}
            className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-darkSilver hover:text-brand-pink transition-colors"
          >
            Ver Todo <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-y-12 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 mb-20">
          {bestsellers.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>

        {/* 3. Full Catalog CTA */}
        <div className="flex justify-center">
          <motion.button
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={onViewAll}
             className="px-10 py-5 rounded-full border border-brand-black text-brand-black font-bold uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all duration-300 shadow-xl"
          >
            Explorar Catálogo Completo
          </motion.button>
        </div>

      </div>
    </section>
  );
};

export default HomeShop;