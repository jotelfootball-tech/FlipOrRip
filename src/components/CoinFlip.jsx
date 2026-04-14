import React from 'react';

export default function CoinFlip({ isFlipping, choice }) {
  return (
    <div className="flex justify-center items-center my-2 relative w-full h-[160px]">
      <div className="absolute w-[180px] h-[180px] rounded-full bg-[rgba(247,147,26,0.12)] animate-ping" style={{ animationDuration: '2s' }}></div>
      <div className="absolute w-[230px] h-[230px] rounded-full bg-[rgba(247,147,26,0.08)] animate-ping" style={{ animationDuration: '2s', animationDelay: '1s' }}></div>

      <div className={`relative w-[140px] h-[140px] rounded-full transition-transform duration-300 ${!isFlipping && 'hover:scale-105'} ${isFlipping ? 'animate-spin' : ''}`}>
        <div className="w-full h-full rounded-full coin-gold flex items-center justify-center shadow-[0_0_50px_rgba(247,147,26,0.6),inset_0_2px_4px_rgba(255,255,255,0.3)] border-4 border-[rgba(255,235,150,0.4)]">
          <span className="text-6xl filter drop-shadow-md">🪙</span>
        </div>
      </div>
    </div>
  );
}
