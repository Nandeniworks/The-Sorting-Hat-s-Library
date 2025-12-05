import React, { useState } from 'react';
import { Button } from './Button';
import { UserPreferences, AVAILABLE_GENRES, READING_SPEEDS, MOOD_OPTIONS } from '../types';
import { Scroll, Sparkles } from 'lucide-react';

interface SortingHatFormProps {
  onSubmit: (prefs: UserPreferences) => void;
  isLoading: boolean;
}

export const SortingHatForm: React.FC<SortingHatFormProps> = ({ onSubmit, isLoading }) => {
  const [step, setStep] = useState(0);
  const [prefs, setPrefs] = useState<UserPreferences>({
    favorites: '',
    genres: [],
    readingSpeed: READING_SPEEDS[1],
    mood: ''
  });

  const toggleGenre = (genre: string) => {
    setPrefs(prev => ({
      ...prev,
      genres: prev.genres.includes(genre)
        ? prev.genres.filter(g => g !== genre)
        : [...prev.genres, genre]
    }));
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = () => {
    onSubmit(prefs);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-6 text-center animate-fadeIn">
             <div className="w-24 h-24 mx-auto mb-4 bg-contain bg-no-repeat bg-center opacity-80" style={{ backgroundImage: "url('https://cdn-icons-png.flaticon.com/512/1000/1000728.png')" }}></div> {/* Placeholder for Hat Icon */}
            <p className="text-xl font-serif text-parchment-200 italic leading-relaxed">
              "Hmm... difficult. Very difficult. Plenty of courage, I see. Not a bad mind, either. <br/>
              Tell me, what tales have already captured your heart?"
            </p>
            <textarea
              value={prefs.favorites}
              onChange={(e) => setPrefs({ ...prefs, favorites: e.target.value })}
              placeholder="e.g. Harry Potter, Pride and Prejudice, The Shining..."
              className="w-full bg-dark-bg/40 border-2 border-parchment-800 rounded p-4 text-parchment-100 focus:border-parchment-400 outline-none h-32 resize-none font-serif text-lg"
            />
            <Button onClick={nextStep} disabled={!prefs.favorites}>Next</Button>
          </div>
        );
      case 1:
        return (
          <div className="space-y-6 text-center animate-fadeIn">
            <p className="text-xl font-serif text-parchment-200 italic">
              "Interesting... and where do your interests truly lie? Which shelves call to you?"
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {AVAILABLE_GENRES.map(genre => (
                <button
                  key={genre}
                  onClick={() => toggleGenre(genre)}
                  className={`p-3 border rounded transition-all duration-300 font-display tracking-wide
                    ${prefs.genres.includes(genre) 
                      ? 'bg-parchment-800 border-parchment-400 text-parchment-100 shadow-[0_0_10px_rgba(209,196,160,0.3)]' 
                      : 'border-parchment-900/50 text-parchment-400 hover:border-parchment-600'}`}
                >
                  {genre}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-4">
              <Button variant="secondary" onClick={prevStep}>Back</Button>
              <Button onClick={nextStep} disabled={prefs.genres.length === 0}>Next</Button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 text-center animate-fadeIn">
            <p className="text-xl font-serif text-parchment-200 italic">
              "And how swiftly do you traverse the pages of knowledge?"
            </p>
            <div className="space-y-2">
              {READING_SPEEDS.map(speed => (
                <button
                  key={speed}
                  onClick={() => setPrefs({ ...prefs, readingSpeed: speed })}
                  className={`w-full p-3 text-left border-l-4 transition-all duration-300 pl-4
                    ${prefs.readingSpeed === speed 
                      ? 'border-parchment-400 bg-parchment-900/30 text-parchment-100' 
                      : 'border-parchment-900/30 text-parchment-400 hover:bg-white/5'}`}
                >
                  {speed}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-6">
              <Button variant="secondary" onClick={prevStep}>Back</Button>
              <Button onClick={nextStep}>Next</Button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6 text-center animate-fadeIn">
            <p className="text-xl font-serif text-parchment-200 italic">
              "Last question. What is the burden or lightness of your soul today? How are you feeling?"
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto custom-scrollbar pr-2">
              {MOOD_OPTIONS.map((option) => (
                <button
                  key={option}
                  onClick={() => setPrefs({ ...prefs, mood: option })}
                  className={`p-3 border text-sm font-display tracking-wide transition-all duration-300 rounded
                    ${prefs.mood === option 
                      ? 'bg-parchment-800 border-parchment-400 text-parchment-100' 
                      : 'bg-dark-bg/40 border-parchment-900/50 text-parchment-400 hover:border-parchment-600 hover:text-parchment-200'
                    }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex justify-between mt-8">
              <Button variant="secondary" onClick={prevStep}>Back</Button>
              <Button onClick={handleSubmit} isLoading={isLoading} disabled={!prefs.mood}>
                <span className="flex items-center gap-2">
                  <Sparkles size={18} /> Sort Me!
                </span>
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-dark-surface/90 border border-parchment-800 p-8 rounded-lg shadow-2xl backdrop-blur-md relative overflow-hidden">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-parchment-400"></div>
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-parchment-400"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-parchment-400"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-parchment-400"></div>

      <div className="flex items-center justify-center mb-6 text-parchment-400">
        <Scroll className="w-8 h-8 opacity-50" />
      </div>

      {renderStep()}
      
      {/* Progress indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {[0, 1, 2, 3].map(i => (
          <div 
            key={i} 
            className={`h-1 rounded-full transition-all duration-300 ${i <= step ? 'w-8 bg-parchment-400' : 'w-2 bg-parchment-900'}`} 
          />
        ))}
      </div>
    </div>
  );
};