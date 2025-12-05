import React from 'react';
import { Book } from '../types';
import { Star } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  index: number;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onSelect, index }) => {
  return (
    <div 
      className="group relative bg-parchment-800 rounded w-full h-80 md:h-96 perspective-1000 cursor-pointer transition-transform hover:-translate-y-2 duration-300"
      onClick={() => onSelect(book)}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Book Cover Design */}
      <div className="absolute inset-0 bg-[#3e3621] rounded shadow-xl border-l-4 border-parchment-900 flex flex-col p-6 overflow-hidden transform transition-transform group-hover:shadow-[0_0_20px_rgba(211,166,37,0.3)]">
         {/* Decorative Border */}
         <div className="absolute top-2 bottom-2 left-2 right-2 border border-parchment-400/30 pointer-events-none"></div>
         <div className="absolute top-3 bottom-3 left-3 right-3 border border-parchment-400/20 pointer-events-none"></div>
         
         <div className="flex-grow flex flex-col items-center justify-center text-center z-10 space-y-4">
           <h3 className="font-display text-xl md:text-2xl text-parchment-200 line-clamp-3 leading-snug">
             {book.title}
           </h3>
           <div className="w-12 h-px bg-parchment-400/50"></div>
           <p className="font-serif text-parchment-400 italic text-sm md:text-base">
             {book.author}
           </p>
         </div>

         <div className="mt-auto flex justify-between items-center text-parchment-400/60 text-xs font-display tracking-widest uppercase">
            <span>Vol. {index + 1}</span>
            <div className="flex items-center gap-1">
               <Star size={12} fill="currentColor" />
               {book.difficultyRating}
            </div>
         </div>
         
         {/* Texture Overlay */}
         <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent pointer-events-none"></div>
      </div>

      {/* Spine Effect (Left Border) */}
      <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/50 to-transparent rounded-l"></div>
    </div>
  );
};