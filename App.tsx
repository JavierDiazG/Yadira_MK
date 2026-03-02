import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import HomeShop from './components/HomeShop';
import Catalog from './components/Catalog';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import AIAdvisor from './components/AIAdvisor';
import IntroOverlay from './components/IntroOverlay';
import ConsultantCTA from './components/ConsultantCTA';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import { AnimatePresence } from 'framer-motion';

type ViewState = 'HOME' | 'CATALOG';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewState>('HOME');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    // Scroll to top when view changes
    window.scrollTo(0, 0);
  }, [view]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-brand-white font-sans">
      <AnimatePresence>
        {loading && <IntroOverlay onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Header 
        cartCount={totalItems} 
        onOpenCart={() => setIsCartOpen(true)} 
        onNavigate={setView}
      />
      
      <main className="flex-grow relative z-0">
        {view === 'HOME' ? (
          <>
            <Hero onShopClick={() => {
                const shopEl = document.getElementById('home-shop');
                shopEl?.scrollIntoView({ behavior: 'smooth' });
            }} />
            
            <About />

            <div id="home-shop">
              <HomeShop 
                onAddToCart={addToCart}
                onViewAll={() => setView('CATALOG')}
              />
            </div>

            <ConsultantCTA />
          </>
        ) : (
          <Catalog 
            products={PRODUCTS} 
            onAddToCart={addToCart} 
            onBack={() => setView('HOME')}
          />
        )}
      </main>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />

      <AIAdvisor />
    </div>
  );
};

export default App;