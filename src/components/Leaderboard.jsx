import React, { useEffect, useState } from 'react';
import { useContract } from '../hooks/useContract';
import { cvToJSON } from '@stacks/transactions';

export default function Leaderboard({ currentAddress }) {
  const { getLeaderboard } = useContract();
  const [playerStats, setPlayerStats] = useState(null);
  const [history, setHistory] = useState([]);
  
  useEffect(() => {
    async function loadStats() {
      if (currentAddress) {
        const statsCV = await getLeaderboard(currentAddress);
        if (statsCV) {
          const json = cvToJSON(statsCV);
          if (json && json.value) {
            setPlayerStats({
              wins: json.value.wins?.value || 0,
              losses: json.value.losses?.value || 0,
              biggest: (json.value['biggest-win']?.value || 0) / 1000000,
              streak: json.value.streak?.value || 0
            });
          }
        }
      }
    }
    loadStats();
  }, [currentAddress, getLeaderboard]);

  const addHistoryEntry = (isWin, amount) => {
    const newEntry = {
      id: Date.now(),
      isWin,
      amount,
      time: new Date().toLocaleTimeString()
    };
    setHistory(prev => [newEntry, ...prev].slice(0, 10));
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-16 mb-16">
      <div className="rounded-2xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] p-6">
        <h2 className="text-2xl font-bebas text-white mb-6 flex items-center gap-2 tracking-widest">
          <span>🏆</span> MY STATS
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-[rgba(255,255,255,0.05)] rounded-xl p-4 text-center border border-[rgba(255,255,255,0.1)]">
            <div className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Wins</div>
            <div className="text-green-400 font-bold text-2xl">{playerStats?.wins || 0}</div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] rounded-xl p-4 text-center border border-[rgba(255,255,255,0.1)]">
            <div className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Losses</div>
            <div className="text-red-400 font-bold text-2xl">{playerStats?.losses || 0}</div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] rounded-xl p-4 text-center border border-[rgba(255,255,255,0.1)]">
            <div className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Best Win</div>
            <div className="text-bitcoin font-bold text-2xl">{playerStats?.biggest || 0} STX</div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] rounded-xl p-4 text-center border border-[rgba(255,255,255,0.1)]">
            <div className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Streak</div>
            <div className="text-bitcoin font-bold text-2xl">🔥 {playerStats?.streak || 0}</div>
          </div>
        </div>

        {history.length > 0 && (
          <div className="mt-6">
            <h3 className="text-white/40 text-[10px] uppercase tracking-widest mb-3">Recent History</h3>
            <div className="flex flex-col gap-2">
              {history.map((entry) => (
                <div 
                  key={entry.id}
                  className={`flex items-center justify-between px-5 py-3 rounded-xl animate-slide-up ${
                    entry.isWin 
                    ? 'bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.2)]' 
                    : 'bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)]'
                  }`}
                >
                  <span className="text-lg">{entry.isWin ? '✅' : '❌'}</span>
                  <span className={entry.isWin ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
                    {entry.isWin ? '+' : '-'}{entry.amount} STX
                  </span>
                  <span className="text-white/30 text-xs">{entry.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="text-white/30 text-xs text-center mt-4">
        Full global leaderboard requires off-chain indexing
      </div>
    </div>
  );
}
