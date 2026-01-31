
import React, { useState } from 'react';

interface SearchScreenProps {
  onSearch: (playerID: string) => void;
}

const SearchScreen: React.FC<SearchScreenProps> = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(inputValue);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#0d33f2] blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#0d33f2] blur-[120px]"></div>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-[400px] flex flex-col gap-4 z-10">
        <div className="relative w-full">
          <input
            autoFocus
            className="form-input block w-full px-6 py-5 bg-white text-gray-900 placeholder:text-gray-400 text-lg font-medium rounded-xl border-none focus:ring-4 focus:ring-[#0d33f2]/20 transition-all shadow-sm text-center"
            placeholder="Enter Player ID"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>
        
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="flex w-full items-center justify-center rounded-xl h-16 bg-[#0d33f2] text-white text-lg font-bold tracking-wide transition-all hover:scale-[1.01] active:scale-[0.98] shadow-[0_0_15px_2px_rgba(13,51,242,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Check Stats</span>
        </button>

        <div className="mt-2 flex flex-col items-center">
          <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-semibold">Ready to scan</p>
        </div>
      </form>
    </div>
  );
};

export default SearchScreen;
