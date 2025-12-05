import React from 'react';
import { HouseTheme } from '../types';
import { LogOut, ArrowLeft } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  theme: HouseTheme;
  onLogout?: () => void;
  onBack?: () => void;
  backLabel?: string;
  backgroundImage?: string;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  theme, 
  onLogout, 
  onBack, 
  backLabel = "Back",
  backgroundImage 
}) => {
  
  const getThemeGradient = () => {
    switch(theme) {
      case 'gryffindor': return 'from-gryffindor-red/30 to-dark-bg/90';
      case 'slytherin': return 'from-slytherin-green/30 to-dark-bg/90';
      case 'ravenclaw': return 'from-ravenclaw-blue/30 to-dark-bg/90';
      case 'hufflepuff': return 'from-hufflepuff-yellow/20 to-dark-bg/90';
      default: return 'from-parchment-900/30 to-dark-bg/90';
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-dark-bg overflow-x-hidden">
      {/* Background Image Layer */}
      {backgroundImage ? (
        <div 
          className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
          style={{ backgroundImage: `url('${backgroundImage}')` }}
        />
      ) : (
        <div className="fixed inset-0 z-0 bg-paper-texture opacity-50" />
      )}

      {/* Dark Overlay for Readability */}
      <div className="fixed inset-0 z-0 bg-black/50 transition-opacity duration-1000" />

      {/* Dynamic Theme/Atmosphere Gradient Overlay */}
      <div 
        className={`fixed inset-0 bg-gradient-to-b ${getThemeGradient()} pointer-events-none z-0 transition-all duration-1000`} 
      />
      
      {/* Floating Dust Particles (Simulated) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-20">
         <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-float blur-[1px]"></div>
         <div className="absolute top-1/3 left-2/3 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-float blur-[1px]" style={{animationDelay: '1s'}}></div>
         <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-white rounded-full animate-float blur-[1px]" style={{animationDelay: '2s'}}></div>
      </div>

       {/* Top Navigation Bar */}
       <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start z-20 pointer-events-none">
          {/* Back Button */}
          <div className="pointer-events-auto">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-4 py-2 text-xs font-display tracking-widest uppercase text-parchment-400 hover:text-parchment-100 transition-colors border border-transparent hover:border-parchment-800 rounded bg-black/40 hover:bg-black/60 backdrop-blur-md group shadow-lg"
                title={backLabel}
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                <span className="hidden md:inline">{backLabel}</span>
              </button>
            )}
          </div>

          {/* Logout Button */}
          <div className="pointer-events-auto">
            {onLogout && (
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-xs font-display tracking-widest uppercase text-parchment-400 hover:text-parchment-100 transition-colors border border-transparent hover:border-parchment-800 rounded bg-black/40 hover:bg-black/60 backdrop-blur-md group shadow-lg"
                title="Return to the Entrance Hall"
              >
                <span className="group-hover:text-red-300 transition-colors hidden md:inline">Mischief Managed</span>
                <LogOut size={14} className="group-hover:text-red-300 transition-colors" />
              </button>
            )}
          </div>
       </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center p-4 md:p-8 mt-12 md:mt-0">
        <div className="w-full max-w-5xl mx-auto">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-4 text-center text-parchment-200/60 text-xs font-serif italic border-t border-parchment-900/30 mt-auto backdrop-blur-sm bg-black/20">
        <p>Managed by the Restricted Section &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};