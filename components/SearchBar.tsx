import React, { useState } from 'react';
import { Search, Mic, Camera, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const toggleVoice = () => {
    // Mock voice interaction
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        setQuery("Labial rojo mate"); // Simulated result in Spanish
        onSearch("Labial rojo mate");
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  const handleImageUpload = () => {
    // Mock image upload trigger
    alert("Cámara/Galería abierta. Simulación de búsqueda por imagen.");
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto mb-10 group">
      <div className="relative flex items-center bg-white rounded-full shadow-lg border border-brand-silver group-focus-within:border-brand-pink group-focus-within:ring-4 ring-brand-pink/10 transition-all duration-300 overflow-hidden">
        
        <div className="pl-6 text-gray-400">
          <Search size={20} />
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre, tono o beneficio..."
          className="w-full py-4 px-4 text-brand-black placeholder-gray-400 focus:outline-none bg-transparent text-base font-medium"
        />

        <div className="flex items-center gap-1 pr-2">
          {query && (
            <button 
              type="button"
              onClick={() => {setQuery(''); onSearch('')}}
              className="p-2 text-gray-400 hover:text-brand-pink transition-colors"
            >
              <X size={18} />
            </button>
          )}

          <div className="h-6 w-[1px] bg-gray-200 mx-1" />

          <button
            type="button"
            onClick={toggleVoice}
            className={`p-3 rounded-full transition-colors ${isListening ? 'bg-brand-pink text-white animate-pulse' : 'text-gray-500 hover:bg-gray-100'}`}
            title="Búsqueda por Voz"
          >
            <Mic size={20} />
          </button>

          <button
            type="button"
            onClick={handleImageUpload}
            className="p-3 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
            title="Búsqueda por Imagen"
          >
            <Camera size={20} />
          </button>
        </div>
      </div>
    </form>
  );
};

export default SearchBar;