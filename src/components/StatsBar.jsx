import React, { useEffect, useState } from 'react';
import { useContract } from '../hooks/useContract';
import { cvToJSON } from '@stacks/transactions';

export default function StatsBar() {
  const { getGlobalStats } = useContract();
  const [stats, setStats] = useState({
    flips: 0,
    wagered: 0,
    biggest: 0,
    pool: 0
  });

  useEffect(() => {
    async function loadStats() {
      const data = await getGlobalStats();
      if (data) {
        const json = cvToJSON(data);
        if (json && json.value) {
          setStats({
            flips: json.value['total-flips']?.value || 0,
            wagered: (json.value['total-wagered']?.value || 0) / 1000000,
            biggest: (json.value['biggest-win-ever']?.value || 0) / 1000000,
            pool: (json.value['contract-balance']?.value || 0) / 1000000,
          });
        }
      }
    }
    loadStats();
    const interval = setInterval(loadStats, 15000);
    return () => clearInterval(interval);
  }, [getGlobalStats]);

  return (
    <div className="grid grid-cols-4 gap-1.5 w-full mb-4 relative z-10">
      <StatCard title="Flips" value={stats.flips} icon="🔄" />
      <StatCard title="Wagered" value={stats.wagered} icon="💰" />
      <StatCard title="Pool" value={stats.pool} icon="🏦" />
      <StatCard title="Big Win" value={stats.biggest} icon="🏆" />
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-[#111111] border border-white/10 rounded-lg p-2 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-bitcoin/30">
      <div className="text-base mb-0.5">{icon}</div>
      <div className="font-bebas text-bitcoin text-[1.1rem] tracking-wider">
        {value.toLocaleString(undefined, { maximumFractionDigits: 1 })}
      </div>
      <div className="text-[7px] text-white/30 uppercase tracking-wider">
        {title}
      </div>
    </div>
  );
}
