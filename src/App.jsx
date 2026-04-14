import React, { useState, useEffect } from 'react';
import { Wallet, Plus, Trophy, Coins, PiggyBank, Award } from 'lucide-react';

function App() {
  const [amount, setAmount] = useState(null);
  const [choice, setChoice] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [result, setResult] = useState(null);
  
  const [stats, setStats] = useState({
    flips: 1247,
    wagered: 8950,
    pool: 2450,
    bigWin: 125
  });

  const handleFlip = () => {
    if (amount === null || choice === null) return;
    
    setIsFlipping(true);
    setResult(null);
    
    setTimeout(() => {
      const won = Math.random() > 0.5;
      setIsFlipping(false);
      
      const newStats = { ...stats };
      newStats.flips += 1;
      newStats.wagered += amount;
      if (won) {
        newStats.pool += amount;
        if (amount * 2 > newStats.bigWin) {
          newStats.bigWin = amount * 2;
        }
      } else {
        newStats.pool -= amount;
      }
      setStats(newStats);
      
      setResult({
        won,
        amount: won ? amount * 2 : amount
      });
    }, 600);
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3">
        <div className="font-bebas text-2xl tracking-wider">
          <span className="text-white">FLIP</span>
          <span className="text-gold">OR</span>
          <span className="text-white">RIP</span>
        </div>
        <button className="flex items-center gap-1.5 bg-gold text-background font-bebas text-sm px-4 py-1.5 rounded-full hover:bg-gold/90 transition-colors">
          <Plus size={16} />
          CONNECT
        </button>
      </header>

      {/* Stats Row */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-4 gap-2">
          <StatCard title="Flips" value={stats.flips.toLocaleString()} icon={<Trophy size={14} />} />
          <StatCard title="Wagered" value={stats.wagered.toLocaleString()} icon={<Coins size={14} />} />
          <StatCard title="Pool" value={stats.pool.toLocaleString()} icon={<PiggyBank size={14} />} />
          <StatCard title="Big Win" value={stats.bigWin.toLocaleString()} icon={<Award size={14} />} />
        </div>
      </div>

      {/* Coin */}
      <div className="flex justify-center items-center py-4 relative">
        <div className="absolute w-48 h-48 rounded-full bg-gold/10 blur-3xl"></div>
        
        <div className={`relative w-36 h-36 rounded-full coin-gold flex items-center justify-center ${isFlipping ? 'coin-flip-animate' : ''}`}>
          <div className="w-28 h-28 rounded-full coin-inner-face flex items-center justify-center">
            <span className="text-5xl filter drop-shadow-lg">
              {choice === null ? '🪙' : choice === true ? '👑' : '🦅'}
            </span>
          </div>
        </div>
      </div>

      {/* Result Badge */}
      {result && (
        <div className="flex justify-center mb-3">
          <div className={`px-4 py-1.5 rounded-full font-bebas text-sm tracking-wider flex items-center gap-2 ${
            result.won ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
          }`}>
            {result.won ? '✅' : '❌'} You {result.won ? 'won' : 'lost'} {result.amount} STX
          </div>
        </div>
      )}

      {/* Side Selector */}
      <div className="px-4 mb-3">
        <div className="flex gap-2">
          <button
            onClick={() => setChoice(true)}
            disabled={isFlipping}
            className={`flex-1 py-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${
              choice === true 
              ? 'border-gold bg-gold/10 text-gold' 
              : 'border-white/10 bg-panel text-white/60 hover:border-white/20'
            } disabled:opacity-50`}
          >
            <span className="text-2xl">👑</span>
            <span className="font-bebas text-sm tracking-wider">HEADS</span>
          </button>

          <button
            onClick={() => setChoice(false)}
            disabled={isFlipping}
            className={`flex-1 py-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${
              choice === false 
              ? 'border-gold bg-gold/10 text-gold' 
              : 'border-white/10 bg-panel text-white/60 hover:border-white/20'
            } disabled:opacity-50`}
          >
            <span className="text-2xl">🦅</span>
            <span className="font-bebas text-sm tracking-wider">TAILS</span>
          </button>
        </div>
      </div>

      {/* Bet Amount Pills */}
      <div className="px-4 mb-4">
        <div className="flex justify-center gap-2">
          {[0.5, 1, 2, 5, 10].map((amt) => (
            <button
              key={amt}
              onClick={() => setAmount(amt)}
              disabled={isFlipping}
              className={`px-4 py-1.5 rounded-full font-bebas text-sm tracking-wider transition-all ${
                amount === amt 
                ? 'bg-gold text-background' 
                : 'bg-panel border border-white/10 text-white/60 hover:border-gold/30'
              } disabled:opacity-50`}
            >
              {amt}
            </button>
          ))}
        </div>
      </div>

      {/* Flip Button */}
      <div className="px-4">
        <button
          onClick={handleFlip}
          disabled={isFlipping || amount === null || choice === null}
          className={`w-full py-4 rounded-xl font-bebas text-xl tracking-wider transition-all ${
            amount === null || choice === null || isFlipping
            ? 'bg-white/10 text-white/30 cursor-not-allowed'
            : 'bg-gold text-background hover:bg-gold/90 shadow-lg shadow-gold/20'
          }`}
        >
          {isFlipping ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin">🪙</span> FLIPPING...
            </span>
          ) : (
            'FLIP COIN'
          )}
        </button>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-panel rounded-lg p-2 flex flex-col items-center text-center border border-white/5">
      <div className="text-white/40 mb-0.5">{icon}</div>
      <div className="font-bebas text-lg text-white tracking-wide">{value}</div>
      <div className="text-[8px] text-white/40 uppercase tracking-wider">{title}</div>
    </div>
  );
}

export default App;
