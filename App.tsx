import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { SortingHatForm } from './components/SortingHatForm';
import { BookCard } from './components/BookCard';
import { ReadingModal } from './components/ReadingModal';
import { LibraryLocator } from './components/LibraryLocator';
import { CommunityModal } from './components/CommunityModal';
import { getBookRecommendations } from './services/geminiService';
import { Book, UserPreferences, HouseTheme } from './types';
import { Button } from './components/Button';
import { RefreshCw, Map, Users } from 'lucide-react';
import { auth } from './services/firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';

// Images - Using the real-world locations that inspired the sets
// Christ Church Hall (Great Hall filming location)
const GREAT_HALL_BG = "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=2560&auto=format&fit=crop"; 
// The Long Room, Trinity College (Library inspiration)
const LIBRARY_BG = "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2560&auto=format&fit=crop";

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [currentHouse, setCurrentHouse] = useState<HouseTheme>('default');
  const [view, setView] = useState<'input' | 'results'>('input');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showLibraryLocator, setShowLibraryLocator] = useState(false);
  const [showCommunity, setShowCommunity] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSortingHatSubmit = async (prefs: UserPreferences) => {
    setIsLoading(true);
    try {
      const books = await getBookRecommendations(prefs);
      setRecommendations(books);
      setView('results');
    } catch (error) {
      alert("The Sorting Hat is confused. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setRecommendations([]);
    setView('input');
    setSelectedBook(null);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      reset();
      setCurrentHouse('default');
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  // Determine Background Image based on state
  const getBackgroundImage = () => {
    if (!user) return GREAT_HALL_BG;
    if (view === 'results') return LIBRARY_BG;
    return GREAT_HALL_BG; // Sorting Hat takes place in the Great Hall
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg text-parchment-200 font-serif">
         <div className="animate-pulse">Loading Hogwarts protections...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <Layout theme="default" backgroundImage={GREAT_HALL_BG}>
        <Login />
      </Layout>
    );
  }

  return (
    <Layout 
      theme={currentHouse} 
      onLogout={handleLogout} 
      onBack={view === 'results' ? reset : undefined}
      backLabel="Return to Sorting Hat"
      backgroundImage={getBackgroundImage()}
    >
      
      {/* View: Input (Sorting Hat) */}
      {view === 'input' && (
        <div className="w-full flex flex-col items-center">
          <SortingHatForm onSubmit={handleSortingHatSubmit} isLoading={isLoading} />
        </div>
      )}

      {/* View: Results (Library Shelves) */}
      {view === 'results' && (
        <div className="w-full animate-fadeIn pb-16">
          <div className="flex flex-col xl:flex-row justify-between items-center mb-8 gap-4 bg-black/60 p-6 rounded-lg backdrop-blur-md border border-parchment-800/50 shadow-2xl">
             <div className="text-center xl:text-left">
                <h2 className="text-3xl font-display text-parchment-200">The Hat's Selection</h2>
                <p className="text-parchment-400 italic">"Curated specifically for your unique mind."</p>
             </div>
             <div className="flex flex-wrap justify-center gap-4">
               <Button variant="secondary" onClick={() => setShowCommunity(true)}>
                 <span className="flex items-center gap-2"><Users size={16} /> Community</span>
               </Button>
               <Button variant="secondary" onClick={() => setShowLibraryLocator(true)}>
                 <span className="flex items-center gap-2"><Map size={16} /> Nearby Archives</span>
               </Button>
               <Button variant="secondary" onClick={reset}>
                 <span className="flex items-center gap-2"><RefreshCw size={16} /> Consult Hat Again</span>
               </Button>
             </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
            {recommendations.map((book, index) => (
              <BookCard 
                key={index} 
                book={book} 
                index={index} 
                onSelect={setSelectedBook} 
              />
            ))}
          </div>
        </div>
      )}

      {/* Modal: Reading Room */}
      {selectedBook && (
        <ReadingModal 
          book={selectedBook} 
          onClose={() => setSelectedBook(null)} 
          currentHouse={currentHouse}
          onHouseChange={setCurrentHouse}
        />
      )}

      {/* Modal: Library Locator */}
      {showLibraryLocator && (
        <LibraryLocator onClose={() => setShowLibraryLocator(false)} />
      )}

      {/* Modal: Community */}
      {showCommunity && (
        <CommunityModal onClose={() => setShowCommunity(false)} />
      )}
    </Layout>
  );
};

export default App;