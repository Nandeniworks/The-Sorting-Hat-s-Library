import React, { useState } from 'react';
import { Button } from './Button';
import { Key, Mail, Wand2 } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      // Auth state change is handled in App.tsx
    } catch (err: any) {
      console.error(err);
      let msg = "The Portrait Hole refuses to open.";
      if (err.code === 'auth/invalid-email') msg = "That email address is not in the scroll.";
      if (err.code === 'auth/user-not-found') msg = "No wizard found with that name.";
      if (err.code === 'auth/wrong-password') msg = "Incorrect password. The Fat Lady is displeased.";
      if (err.code === 'auth/email-already-in-use') msg = "That wizard is already registered.";
      if (err.code === 'auth/weak-password') msg = "Your spell (password) is too weak.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center animate-flicker">
      <div className="bg-dark-surface/80 p-8 md:p-12 rounded-lg border-2 border-parchment-800 shadow-[0_0_50px_rgba(0,0,0,0.8)] max-w-md w-full backdrop-blur-sm">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display text-parchment-200 mb-2 tracking-widest text-shadow">Bibliotheca</h1>
          <p className="text-parchment-400 italic">"I solemnly swear that I am up to no good."</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-display uppercase tracking-widest text-parchment-400">
              Email Address
            </label>
            <div className="relative group">
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-dark-bg/50 border-b-2 border-parchment-800 focus:border-parchment-400 text-parchment-100 px-4 py-3 outline-none transition-all font-serif text-lg placeholder-parchment-900/50 pl-10"
                placeholder="wizard@hogwarts.edu"
                required
              />
              <Mail className="absolute left-3 top-3.5 text-parchment-800 h-5 w-5 group-focus-within:text-parchment-400 transition-colors" />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-display uppercase tracking-widest text-parchment-400">
              Password
            </label>
            <div className="relative group">
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-dark-bg/50 border-b-2 border-parchment-800 focus:border-parchment-400 text-parchment-100 px-4 py-3 outline-none transition-all font-serif text-lg placeholder-parchment-900/50 pl-10"
                placeholder="Speak friend and enter..."
                required
              />
              <Key className="absolute left-3 top-3.5 text-parchment-800 h-5 w-5 group-focus-within:text-parchment-400 transition-colors" />
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm font-serif italic text-center animate-pulse border border-red-900/50 bg-red-900/10 p-2 rounded">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full mt-4" isLoading={isLoading}>
            {isRegistering ? 'Cast Registration Spell' : 'Unlock Library'}
          </Button>

          <div className="text-center mt-4">
             <button 
                type="button" 
                onClick={() => { setError(''); setIsRegistering(!isRegistering); }}
                className="text-parchment-400 hover:text-parchment-200 text-sm font-serif italic underline decoration-parchment-800 hover:decoration-parchment-400 transition-all"
             >
                {isRegistering ? "Already have a wand? Log in." : "First time at Hogwarts? Register."}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};