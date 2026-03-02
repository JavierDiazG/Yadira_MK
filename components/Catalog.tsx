import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '../types';
import ProductCard from './ProductCard';
import SearchBar from './SearchBar';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface CatalogProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onBack: () => void;
}

const Catalog: React.FC<CatalogProps> = ({ products, onAddToCart, onBack }) => {
  const [activeCategory, setActiveCategory] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Todas', ...Object.values(ProductCategory)];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = activeCategory === 'Todas' || p.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-brand-white pt-28 pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center mb-8">
           <button 
             onClick={onBack}
             className="flex items-center gap-2 text-sm font-bold text-brand-darkSilver hover:text-brand-pink transition-colors"
           >
             <ArrowLeft size={16} /> Regresar al Inicio
           </button>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-black tracking-tight mb-4">
            Colección Completa
          </h2>
          <p className="text-brand-darkSilver max-w-xl mx-auto">
            Explora nuestra gama completa de productos de belleza de alta fidelidad. Usa la búsqueda por voz o texto para encontrar lo que necesitas.
          </p>
        </div>

        {/* Advanced Search */}
        <SearchBar onSearch={setSearchQuery} />

        {/* Filter Tabs */}
        <div className="flex justify-center flex-wrap gap-3 mb-12 sticky top-24 z-30 bg-white/80 backdrop-blur-md py-4 -mx-4 px-4 border-b border-brand-silver/50">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border
                ${activeCategory === category 
                  ? 'bg-brand-black text-white border-brand-black shadow-lg' 
                  : 'bg-white text-gray-500 border-brand-silver hover:border-brand-black hover:text-brand-black'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 gap-y-12 gap-x-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </motion.div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-32 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4 text-4xl">
               🤔
            </div>
            <h3 className="text-xl font-bold text-brand-black">No se encontraron resultados</h3>
            <p className="text-gray-400 mt-2">Intenta ajustar tu búsqueda o filtros.</p>
            <button 
              onClick={() => {setSearchQuery(''); setActiveCategory('Todas')}}
              className="mt-6 text-brand-pink font-bold hover:underline"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default Catalog;