import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';
import { CURRENCY_SYMBOL } from '../constants';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="group relative flex flex-col bg-white"
    >
      {/* Image Area */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-silver/20 rounded-lg mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-in-out mix-blend-multiply"
        />
        
        {/* Overlay Tag */}
        <div className="absolute top-3 left-3">
           <span className="inline-block px-2 py-1 text-[9px] font-bold uppercase tracking-widest text-brand-black bg-white/80 backdrop-blur-sm">
             {product.category}
           </span>
        </div>

        {/* Add Button (Hover) */}
        <button
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 right-4 p-3 rounded-full bg-brand-pink text-white shadow-xl translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-brand-black hover:scale-110"
          aria-label="Add to cart"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-serif font-medium text-brand-black leading-tight group-hover:text-brand-pink transition-colors">
            {product.name}
          </h3>
          <span className="text-sm font-bold text-brand-black">{CURRENCY_SYMBOL}{product.price.toFixed(2)}</span>
        </div>
        
        <p className="text-sm text-gray-500 mt-2 line-clamp-2 font-light">
          {product.description}
        </p>
        
        <div className="mt-4 pt-3 border-t border-brand-silver/50 flex gap-2">
           {product.benefits.slice(0, 1).map((benefit, idx) => (
             <span key={idx} className="text-[9px] uppercase tracking-wider font-bold text-brand-darkSilver">
               • {benefit}
             </span>
           ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;