import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Loader2, Terminal } from 'lucide-react';
import { ChatMessage } from '../types';
import { getBeautyAdvisorChat } from '../services/geminiService';
import { GenerateContentResponse } from "@google/genai";

const AIAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '¡Hola! Soy tu experta en belleza Yadira. Pregúntame sobre tonos o rutinas de cuidado de la piel. ✨' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const chat = getBeautyAdvisorChat();
      const result: GenerateContentResponse = await chat.sendMessage({ message: userMsg });
      const responseText = result.text;

      setMessages(prev => [...prev, { role: 'model', text: responseText || "Déjame revisar mi base de datos..." }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Tengo problemas para conectar con el sistema de belleza. Por favor intenta de nuevo.", isError: true }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          id="advisor"
          className="fixed bottom-8 right-8 z-40 flex items-center justify-center w-14 h-14 bg-brand-pink text-white rounded-full shadow-xl hover:scale-110 transition-all duration-300 group hover:shadow-brand-pink/50"
        >
          <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-8 right-8 z-50 w-[90vw] sm:w-[380px] bg-white rounded-2xl shadow-2xl flex flex-col border border-brand-silver overflow-hidden h-[600px] animate-in slide-in-from-bottom-10 fade-in duration-300">
          {/* Header */}
          <div className="bg-brand-pink p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white tracking-wide">Yadira AI</h3>
                <p className="text-[10px] text-white/80 uppercase tracking-widest">En Línea</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white/80 hover:text-white transition-colors p-1 hover:bg-white/10 rounded"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-brand-silver/10">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-brand-black text-white rounded-br-none'
                      : 'bg-white text-gray-700 border border-brand-silver rounded-bl-none'
                  } ${msg.isError ? 'border-red-500 bg-red-50 text-red-600' : ''}`}
                >
                   <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {loading && (
               <div className="flex justify-start">
                 <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none border border-brand-silver flex items-center gap-2 shadow-sm">
                    <Loader2 size={14} className="animate-spin text-brand-pink" />
                    <span className="text-xs font-bold text-gray-400 tracking-widest">PENSANDO</span>
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-brand-silver">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Pide recomendaciones..."
                className="w-full pl-4 pr-12 py-4 bg-brand-silver/20 text-brand-black rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all placeholder-gray-500 font-medium"
                disabled={loading}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className="absolute right-2 p-2 bg-brand-pink text-white rounded-lg hover:bg-brand-pink/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAdvisor;