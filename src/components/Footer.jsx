import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

export default function Footer({ couple, eventDate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 px-4 text-center border-t border-[#84543D]/10 mt-6 bg-[#F8F0E5]">
      <div className="max-w-md mx-auto flex flex-col items-center space-y-3">
        <h3 className="font-serif text-lg font-bold tracking-[0.15em] text-[#84543D] uppercase">
          {couple.primary}
        </h3>

        <p className="font-serif text-xs text-[#84543D]/70 tracking-wide">
          {eventDate.display} • {eventDate.year}
        </p>

        <button
          onClick={scrollToTop}
          className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#84543D] text-white text-[11px] font-serif uppercase tracking-wider hover:bg-[#84543D] transition-colors cursor-pointer shadow-xs"
        >
          <ArrowUp className="w-3 h-3" />
          <span>Back to Top</span>
        </button>

        <p className="text-[10px] text-[#84543D]/40 tracking-wider uppercase pt-4 flex items-center justify-center gap-1">
          Made with <Heart className="w-2.5 h-2.5 text-[#84543D] fill-[#84543D]" /> for {couple.primary}
        </p>
      </div>
    </footer>
  );
}
