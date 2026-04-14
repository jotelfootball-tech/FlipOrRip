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
    const interval = setInterval(loadStats, 15000); // Poll every 15s
    return () => clearInterval(interval);
  }, [getGlobalStats]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-5xl mx-auto px-4 mb-10 relative z-10">
      <StatCard title="Total Flips" value={stats.flips} suffix="" icon="🔄" />
      <StatCard title="Total Wagered" value={stats.wagered} suffix=" STX" icon="💰" />
      <StatCard title="Contract Pool" value={stats.pool} suffix=" STX" icon="🏦" />
      <StatCard title="Biggest Win" value={stats.biggest} suffix=" STX" icon="🏆" />
    </div>
  );
}

function StatCard({ title, value, suffix, icon }) {
  return (
    <div className="bg-[#111111] border border-[rgba(247,147,26,0.2)] rounded-2xl p-5 flex flex-col items-center justify-center text-center transition-all duration-300 ease-in-out hover:border-[rgba(247,147,26,0.6)] hover:bg-[rgba(247,147,26,0.05)]">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="font-bebas text-bitcoin text-[1.6rem] tracking-[0.1em] flex items-baseline gap-1">
        {value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
        <span className="text-sm">{suffix}</span>
      </div>
      <div className="text-[10px] text-white/30 uppercase tracking-widest mt-1">
        {title}
      </div>
    </div>
  );
}
