
import React, { useEffect, useState } from 'react';
import { generateMatchAnalysis } from '../services/geminiService';

interface StatsScreenProps {
  playerID: string;
  onBack: () => void;
}

const StatsScreen: React.FC<StatsScreenProps> = ({ playerID, onBack }) => {
  const [report, setReport] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchReport() {
      setLoading(true);
      const data = await generateMatchAnalysis(playerID);
      setReport(data);
      setLoading(false);
    }
    fetchReport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerID]);

  // Basic Markdown to HTML helper (simple string replacement for high-fidelity to user's requested layout)
  const renderContent = (content: string) => {
    // Split by double newline to get paragraphs/sections
    return content.split('\n\n').map((block, index) => {
      // Heading logic
      if (block.startsWith('1.') || block.startsWith('2.') || block.startsWith('3.')) {
        const title = block.split('\n')[0];
        const listItems = block.split('\n').slice(1);
        return (
          <div key={index} className="mb-8">
            <h3 className="text-white font-semibold mb-3">{title}</h3>
            <ul className="space-y-3 list-none border-l border-white/10 pl-4">
              {listItems.map((item, i) => (
                <li key={i} className="text-slate-300 font-light">
                  {item.replace(/[*#]/g, '').trim()}
                </li>
              ))}
            </ul>
          </div>
        );
      }

      // Summary/Concluding part
      if (block.includes('总结：')) {
        return (
          <div key={index} className="pt-4 border-t border-white/5 mt-8">
             <div className="space-y-4" dangerouslySetInnerHTML={{ 
               __html: block
                .replace(/\n/g, '<br/>')
                .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
             }} />
          </div>
        );
      }

      // Default paragraph with bolding support
      return (
        <p key={index} className="mb-4 text-slate-300 font-light leading-relaxed" dangerouslySetInnerHTML={{ 
          __html: block.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') 
        }} />
      );
    });
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#0a0c14] max-w-md mx-auto overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center bg-[#0a0c14]/80 backdrop-blur-md p-4 justify-between">
        <div 
          onClick={onBack}
          className="flex size-10 shrink-0 items-center justify-center cursor-pointer hover:bg-white/5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-white">arrow_back_ios</span>
        </div>
        <h2 className="text-sm font-medium leading-tight tracking-widest uppercase opacity-60 flex-1 text-center pr-10">
          Player Stats
        </h2>
      </div>

      <div className="flex flex-col px-6 pt-4 pb-12">
        {/* Name Header */}
        <div className="text-center mb-10">
          <h1 className="text-white text-4xl font-light tracking-tight mb-2">
            {playerID}
          </h1>
          <div className="h-px w-12 bg-[#0d33f2] mx-auto opacity-50"></div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-12 h-12 border-4 border-[#0d33f2]/30 border-t-[#0d33f2] rounded-full animate-spin"></div>
            <p className="text-white/40 text-sm animate-pulse tracking-widest uppercase">Analyzing Data...</p>
          </div>
        ) : (
          <div className="space-y-6 text-[15px] leading-relaxed">
            {renderContent(report)}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsScreen;
