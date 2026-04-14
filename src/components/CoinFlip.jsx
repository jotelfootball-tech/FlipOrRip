import React from 'react';

export default function CoinFlip({ isFlipping, choice }) {
  return (
    <div className="flex justify-center items-center my-12 relative w-full h-[200px]">
      
      {/* Glow Rings behind the coin */}
      <div className="absolute w-[180px] h-[180px] rounded-full bg-[rgba(247,147,26,0.15)] animate-ping" style={{ animationDuration: '2s' }}></div>
      <div className="absolute w-[220px] h-[220px] rounded-full bg-[rgba(247,147,26,0.10)] animate-ping" style={{ animationDuration: '2s', animationDelay: '1s' }}></div>

      {/* The Coin */}
      <div className={`relative w-[144px] h-[144px] rounded-full transition-transform duration-300 ${!isFlipping && 'hover:scale-110'} ${isFlipping ? 'animate-spin' : ''}`}>
        <div className="w-full h-full rounded-full coin-gold flex items-center justify-center shadow-[0_0_50px_rgba(247,147,26,0.7),inset_0_2px_4px_rgba(255,255,255,0.3)] border-4 border-[rgba(255,235,150,0.4)]">
          {/* Internal Content (if choice is somehow passed here, though usually we just show default) */}
          <span className="text-6xl filter drop-shadow-md pb-2">🪙</span>
        </div>
      </div>

    </div>
  );
}
