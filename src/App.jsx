import React, { useState } from 'react';
import Navbar from './components/Navbar';
import StatsBar from './components/StatsBar';
import CoinFlip from './components/CoinFlip';
import BetControls from './components/BetControls';
import ResultModal from './components/ResultModal';
import Leaderboard from './components/Leaderboard';
import { useWallet } from './hooks/useWallet';
import { useContract } from './hooks/useContract';

function App() {
  const { isConnected, userData, login } = useWallet();
  const { flipCoin, isPending } = useContract(userData);
  
  const [amount, setAmount] = useState(null);
  const [choice, setChoice] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [isWin, setIsWin] = useState(false);
  const [activeTab, setActiveTab] = useState('game');

  const currentAddress = userData?.profile?.stxAddress?.mainnet || userData?.profile?.stxAddress?.testnet || '';

  const handleFlip = () => {
    if (amount === null || choice === null) return;
    
    flipCoin(choice, amount, 
      (txData) => {
        setIsFlipping(true);
        setTimeout(() => {
          setIsFlipping(false);
          const mockWin = Math.random() > 0.5;
          setIsWin(mockWin);
          setModalOpen(true);
        }, 3000);
      },
      (error) => {
        console.log("Transaction failed or cancelled", error);
        setIsFlipping(false);
      }
    );
  };

  const tabs = [
    { id: 'game', label: 'Game' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'history', label: 'History' }
  ];

  return (
    <div className="min-h-screen relative flex flex-col font-sans">
      <div className="bg-blob"></div>

      <div className="w-full z-10">
        <Navbar />
      </div>

      <main className="flex-1 w-full flex flex-col z-10 px-4 pb-32 overflow-y-auto w-full animate-pop-in mt-4">
        
        <StatsBar />

        {/* Tab Switcher */}
        <div className="w-full max-w-lg mx-auto mb-8">
          <div className="flex bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-2xl p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 rounded-xl font-bebas text-sm tracking-widest transition-all ${
                  activeTab === tab.id
                  ? 'bg-bitcoin text-black shadow-[0_0_15px_rgba(247,147,26,0.4)]'
                  : 'text-white/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'game' && (
          <div className="flex flex-col items-center gap-6 w-full">
            <div className="w-full relative scale-90">
              <CoinFlip isFlipping={isFlipping} choice={choice} />
            </div>
            
            <div className="w-full">
              <BetControls 
                amount={amount} 
                setAmount={setAmount} 
                choice={choice} 
                setChoice={setChoice}
                onFlip={!isConnected ? login : handleFlip}
                isPending={isPending || isFlipping}
                isConnected={isConnected}
                login={login}
              />
            </div>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <Leaderboard currentAddress={currentAddress} />
        )}

        {activeTab === 'history' && (
          <div className="w-full max-w-lg mx-auto">
            <div className="text-center text-white/40 py-8">
              History view - connect wallet to track your flip history
            </div>
          </div>
        )}
      </main>

      <ResultModal 
        isOpen={modalOpen} 
        isWin={isWin} 
        amount={amount} 
        onClose={() => setModalOpen(false)} 
      />
    </div>
  );
}

export default App;
