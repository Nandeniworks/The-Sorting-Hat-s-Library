import React, { useState, useEffect } from 'react';
import { X, MapPin, Compass } from 'lucide-react';
import { findNearbyLibraries } from '../services/geminiService';
import { LibraryLocation } from '../types';

interface LibraryLocatorProps {
  onClose: () => void;
}

export const LibraryLocator: React.FC<LibraryLocatorProps> = ({ onClose }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{text: string, libraries: LibraryLocation[]} | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const data = await findNearbyLibraries(position.coords.latitude, position.coords.longitude);
            setResult(data);
          } catch (err) {
            setError("The location spell fizzled. Could not retrieve library data.");
          } finally {
            setLoading(false);
          }
        },
        (err) => {
          setError("Location access denied. The Marauder's Map cannot find you.");
          setLoading(false);
        }
      );
    } else {
      setError("Your device does not support magical tracking (Geolocation).");
      setLoading(false);
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl h-[80vh] flex flex-col bg-parchment-200 text-parchment-900 rounded-lg shadow-2xl overflow-hidden border-8 border-parchment-800">
        
        {/* Header */}
        <div className="p-6 bg-parchment-300 border-b border-parchment-400 flex justify-between items-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')]"></div>
            <h2 className="text-2xl font-display font-bold tracking-widest text-parchment-900 relative z-10 flex items-center gap-3">
              <Compass className="animate-pulse" />
              The Marauder's Map of Archives
            </h2>
            <button 
              onClick={onClose}
              className="p-2 text-parchment-900 hover:text-red-700 transition-colors relative z-10"
            >
              <X size={28} />
            </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-8 bg-cover bg-center custom-scrollbar" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/aged-paper.png')"}}>
          
          {loading && (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="w-16 h-16 border-4 border-parchment-800 border-t-transparent rounded-full animate-spin"></div>
              <p className="font-serif italic text-xl">Consulting the magical maps...</p>
              <p className="text-sm opacity-60">"I solemnly swear that I am up to no good."</p>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 text-red-800">
              <div className="text-6xl">⚡</div>
              <p className="font-serif text-xl">{error}</p>
              <button onClick={onClose} className="underline hover:text-red-900">Close Map</button>
            </div>
          )}

          {result && (
            <div className="space-y-8 animate-fadeIn">
               <div className="prose prose-p:font-serif prose-headings:font-display max-w-none text-parchment-900">
                  <div className="text-lg italic text-center border-b border-parchment-400 pb-4 mb-6">
                    {/* Render the text response as markdown-ish content */}
                    {result.text.split('\n').map((line, i) => (
                      <p key={i} className="mb-2">{line}</p>
                    ))}
                  </div>
               </div>

               {result.libraries.length > 0 && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {result.libraries.map((lib, idx) => (
                     <div
                      key={idx} 
                      className="group block p-4 border-2 border-parchment-400 bg-parchment-100 hover:bg-white hover:shadow-lg transition-all transform hover:-translate-y-1 rounded relative overflow-hidden"
                     >
                       <div className="flex items-start gap-3">
                         <MapPin className="text-red-800 mt-1 shrink-0" />
                         <div>
                           <h3 className="font-display font-bold text-lg text-parchment-900 group-hover:text-red-800 transition-colors">{lib.name}</h3>
                           <p className="text-sm font-serif italic opacity-70 mt-1">Found in the archives</p>
                         </div>
                       </div>
                     </div>
                   ))}
                 </div>
               )}
               
               <div className="text-center pt-8 opacity-50 text-xs font-serif">
                 *Locations provided by the Google Maps Spell*
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};