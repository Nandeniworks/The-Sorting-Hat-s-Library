import React, { useState } from 'react';
import { Book, HouseTheme, ReadingSettings } from '../types';
import { X, Moon, Sun, Type, BookOpen } from 'lucide-react';
import { Button } from './Button';

interface ReadingModalProps {
  book: Book;
  onClose: () => void;
  currentHouse: HouseTheme;
  onHouseChange: (house: HouseTheme) => void;
}

export const ReadingModal: React.FC<ReadingModalProps> = ({ book, onClose, currentHouse, onHouseChange }) => {
  const [settings, setSettings] = useState<ReadingSettings>({
    isDarkMode: true, // Internal state for the reading paper itself
    fontSize: 'text-lg',
    fontFamily: 'font-serif'
  });

  // House Themes for the modal UI
  const houseColors = {
    default: "border-parchment-400",
    gryffindor: "border-gryffindor-red",
    slytherin: "border-slytherin-green",
    ravenclaw: "border-ravenclaw-blue",
    hufflepuff: "border-hufflepuff-yellow",
  };

  const houseBgs = {
    default: "bg-dark-surface",
    gryffindor: "bg-[#2a0a0a]",
    slytherin: "bg-[#0a1a10]",
    ravenclaw: "bg-[#0a0f20]",
    hufflepuff: "bg-[#2a2010]",
  };

  // Paper Themes
  const paperClass = settings.isDarkMode 
    ? "bg-[#1a1818] text-parchment-200" 
    : "bg-[#f5f1e6] text-[#2c2626]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className={`relative w-full max-w-4xl h-[85vh] flex flex-col rounded-lg shadow-2xl overflow-hidden border-4 transition-colors duration-500 ${houseColors[currentHouse]} ${houseBgs[currentHouse]}`}>
        
        {/* Toolbar */}
        <div className="p-4 border-b border-white/10 flex flex-wrap gap-4 justify-between items-center bg-black/20">
            <div className="flex items-center gap-4">
               <span className="font-display text-parchment-200 uppercase tracking-widest hidden md:inline">Atmosphere:</span>
               <div className="flex gap-2">
                  <button onClick={() => onHouseChange('gryffindor')} className="w-6 h-6 rounded-full bg-gryffindor-red border border-white/20 hover:scale-110 transition-transform" title="Gryffindor"></button>
                  <button onClick={() => onHouseChange('slytherin')} className="w-6 h-6 rounded-full bg-slytherin-green border border-white/20 hover:scale-110 transition-transform" title="Slytherin"></button>
                  <button onClick={() => onHouseChange('ravenclaw')} className="w-6 h-6 rounded-full bg-ravenclaw-blue border border-white/20 hover:scale-110 transition-transform" title="Ravenclaw"></button>
                  <button onClick={() => onHouseChange('hufflepuff')} className="w-6 h-6 rounded-full bg-hufflepuff-yellow border border-white/20 hover:scale-110 transition-transform" title="Hufflepuff"></button>
                  <button onClick={() => onHouseChange('default')} className="w-6 h-6 rounded-full bg-parchment-900 border border-white/20 hover:scale-110 transition-transform" title="Dark Academia"></button>
               </div>
            </div>

            <div className="flex items-center gap-2">
                <button 
                  onClick={() => setSettings(prev => ({...prev, isDarkMode: !prev.isDarkMode}))}
                  className="p-2 text-parchment-200 hover:bg-white/10 rounded"
                >
                  {settings.isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <div className="flex items-center gap-1 border-l border-white/10 pl-2">
                  <Type size={16} className="text-parchment-400" />
                  <select 
                    value={settings.fontSize}
                    onChange={(e) => setSettings(prev => ({...prev, fontSize: e.target.value as any}))}
                    className="bg-transparent text-parchment-200 text-sm outline-none cursor-pointer"
                  >
                    <option value="text-sm">Small</option>
                    <option value="text-base">Medium</option>
                    <option value="text-lg">Large</option>
                    <option value="text-xl">Extra Large</option>
                  </select>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 text-parchment-200 hover:text-red-400 transition-colors ml-4"
                >
                  <X size={24} />
                </button>
            </div>
        </div>

        {/* Content Area */}
        <div className={`flex-grow overflow-y-auto p-8 md:p-16 custom-scrollbar ${paperClass} transition-colors duration-300`}>
          <div className="max-w-2xl mx-auto space-y-8">
            <header className="text-center border-b-2 border-current/20 pb-8">
              <h2 className={`font-display text-4xl mb-4 leading-tight`}>{book.title}</h2>
              <p className="font-serif italic text-xl opacity-80">by {book.author}</p>
            </header>

            <div className={`prose ${settings.fontSize} ${settings.fontFamily} max-w-none leading-relaxed opacity-90`}>
              <div className="flex items-start gap-4 mb-8 p-4 bg-current/5 rounded-lg border border-current/10">
                <BookOpen className="shrink-0 mt-1" />
                <div>
                   <h3 className="font-display font-bold mb-2 uppercase text-sm tracking-wide opacity-70">The Sorting Hat Says:</h3>
                   <p className="italic">"{book.matchReason}"</p>
                </div>
              </div>

              <h3 className="font-display font-bold text-2xl mb-4 border-b border-current/10 inline-block pb-1">Summary</h3>
              <p className="whitespace-pre-line text-justify">
                {book.summary}
              </p>
              
              <div className="mt-12 pt-8 border-t border-current/10 flex justify-between items-end">
                <div>
                  <span className="block font-display text-xs uppercase tracking-widest opacity-60 mb-1">Difficulty Rating</span>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-display">{book.difficultyRating}</span>
                    <span className="text-sm opacity-60 mb-2">/ 10</span>
                  </div>
                </div>
                <div className="text-right opacity-60 text-sm italic">
                  Excerpt not available in magical preview. <br/> Please consult your local bookstore.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};