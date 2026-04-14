import React, { useEffect, useState } from 'react';
import { useContract } from '../hooks/useContract';
import { cvToJSON } from '@stacks/transactions';

export default function Leaderboard({ currentAddress }) {
  const { getLeaderboard } = useContract();
  const [playerStats, setPlayerStats] = useState(null);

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

  return (
    <div className="w-full max-w-sm mx-auto mt-6">
      <div className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] p-4">
        <h2 className="font-bebas text-lg text-white mb-3 tracking-widest flex items-center gap-2">
          <span>🏆</span> MY STATS
        </h2>
        
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-[rgba(255,255,255,0.05)] rounded-lg p-2 text-center">
            <div className="text-white/30 text-[8px] uppercase tracking-wider">Wins</div>
            <div className="text-green-400 font-bold text-lg">{playerStats?.wins || 0}</div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] rounded-lg p-2 text-center">
            <div className="text-white/30 text-[8px] uppercase tracking-wider">Loss</div>
            <div className="text-red-400 font-bold text-lg">{playerStats?.losses || 0}</div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] rounded-lg p-2 text-center">
            <div className="text-white/30 text-[8px] uppercase tracking-wider">Best</div>
            <div className="text-bitcoin font-bold text-lg">{playerStats?.biggest || 0}</div>
          </div>
          <div className="bg-[rgba(255,255,255,0.05)] rounded-lg p-2 text-center">
            <div className="text-white/30 text-[8px] uppercase tracking-wider">Streak</div>
            <div className="text-bitcoin font-bold text-lg">🔥{playerStats?.streak || 0}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
