import React from 'react';
import { X, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { PROMOTER_PHONE_NUMBER, CURRENCY_SYMBOL } from '../constants';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onRemoveItem,
  onUpdateQuantity
}) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;

    let message = "*Pedido - Yadira_MK:*\n\n";
    items.forEach(item => {
      message += `• ${item.name} (x${item.quantity}) - ${CURRENCY_SYMBOL}${(item.price * item.quantity).toFixed(2)}\n`;
    });
    message += `\n*Total Estimado:* ${CURRENCY_SYMBOL}${total.toFixed(2)}`;
    message += `\n\nPor favor confirma disponibilidad y envío.`;

    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${PROMOTER_PHONE_NUMBER}?text=${encodedMessage}`;
    
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-brand-silver">
            <div className="flex items-center gap-2">
               <ShoppingBag size={20} className="text-brand-black" />
               <h2 className="text-lg font-bold text-brand-black tracking-wide">Tu Carrito</h2>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-brand-black transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-300">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
                <div className="p-6 rounded-full bg-brand-silver/30">
                   <ShoppingBag className="w-10 h-10 opacity-50" />
                </div>
                <p className="font-medium">Tu bolsa está vacía.</p>
                <button onClick={onClose} className="text-sm text-brand-pink font-bold hover:underline underline-offset-4">
                  Empezar a Comprar
                </button>
              </div>
            ) : (
              <ul className="space-y-8">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 animate-fade-in">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-brand-silver bg-gray-50">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center mix-blend-multiply"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between text-sm font-medium text-brand-black">
                          <h3 className="line-clamp-2 mr-2 font-serif">{item.name}</h3>
                          <p className="font-mono">{CURRENCY_SYMBOL}{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="mt-1 text-xs text-gray-500 uppercase tracking-wider">{item.category}</p>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center border border-brand-silver rounded-md">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="px-2 py-1 text-gray-500 hover:text-black transition-colors disabled:opacity-30"
                            disabled={item.quantity <= 1}
                          >
                            -
                          </button>
                          <span className="px-2 py-1 text-black font-mono text-xs w-8 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="px-2 py-1 text-gray-500 hover:text-black transition-colors"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="font-medium text-xs text-red-500 hover:text-red-700 flex items-center gap-1 transition-colors"
                        >
                          <Trash2 size={14} />
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-brand-silver p-6 bg-gray-50">
              <div className="flex justify-between text-base font-bold text-brand-black mb-4">
                <p>Subtotal</p>
                <p className="font-mono text-xl">{CURRENCY_SYMBOL}{total.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-xs text-gray-500 mb-6">
                Envío e impuestos calculados al finalizar con tu consultora.
              </p>
              <button
                onClick={handleWhatsAppCheckout}
                className="group w-full flex items-center justify-center gap-3 rounded-lg border border-transparent bg-[#25D366] px-6 py-4 text-sm font-bold text-white uppercase tracking-wider shadow-lg hover:bg-[#20bd5a] hover:shadow-[#25d366]/30 transition-all duration-300"
              >
                <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
                Pagar vía WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;