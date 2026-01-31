
import React, { useState } from 'react';
import SearchScreen from './components/SearchScreen';
import StatsScreen from './components/StatsScreen';

enum AppView {
  SEARCH = 'SEARCH',
  STATS = 'STATS'
}

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.SEARCH);
  const [playerID, setPlayerID] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSearch = (id: string) => {
    if (!id.trim()) return;
    setPlayerID(id);
    setLoading(true);
    // Simulate navigation/loading for better UX before API call in StatsScreen
    setView(AppView.STATS);
  };

  const handleBack = () => {
    setView(AppView.SEARCH);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center">
      {view === AppView.SEARCH ? (
        <SearchScreen onSearch={handleSearch} />
      ) : (
        <StatsScreen playerID={playerID} onBack={handleBack} />
      )}
    </div>
  );
};

export default App;
