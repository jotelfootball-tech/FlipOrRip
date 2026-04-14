import React from 'react';

export default function BetControls({ amount, setAmount, choice, setChoice, onFlip, isPending, isConnected, login }) {
  const amounts = [0.5, 1, 2, 5, 10];

  return (
    <div className="flex flex-col items-center w-full z-10">
      <div className="flex justify-center gap-2 w-full mb-3">
        <button
          onClick={() => setChoice(true)}
          disabled={isPending}
          className={`flex-1 flex flex-col items-center justify-center py-3 rounded-lg transition-all duration-200 ${
            choice === true 
            ? 'bg-gradient-to-b from-bitcoin to-[#e07800] text-black shadow-[0_0_20px_rgba(247,147,26,0.5)]' 
            : 'bg-[#111111] border border-white/10 text-white'
          } disabled:opacity-50`}
        >
          <span className="text-2xl">👑</span>
          <span className="font-bebas text-sm tracking-wider">HEADS</span>
        </button>

        <button
          onClick={() => setChoice(false)}
          disabled={isPending}
          className={`flex-1 flex flex-col items-center justify-center py-3 rounded-lg transition-all duration-200 ${
            choice === false 
            ? 'bg-gradient-to-b from-bitcoin to-[#e07800] text-black shadow-[0_0_20px_rgba(247,147,26,0.5)]' 
            : 'bg-[#111111] border border-white/10 text-white'
          } disabled:opacity-50`}
        >
          <span className="text-2xl">🦅</span>
          <span className="font-bebas text-sm tracking-wider">TAILS</span>
        </button>
      </div>

      <div className="w-full mb-3">
        <div className="flex justify-center gap-1.5">
          {amounts.map((amt) => (
            <button
              key={amt}
              onClick={() => setAmount(amt)}
              disabled={isPending}
              className={`px-2.5 py-1.5 rounded-md font-bebas text-xs tracking-wider transition-all ${
                amount === amt 
                ? 'bg-bitcoin text-black shadow-[0_0_10px_rgba(247,147,26,0.5)]' 
                : 'bg-[#111111] border border-white/10 text-white/60'
              } disabled:opacity-50`}
            >
              {amt}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={!isConnected ? login : onFlip}
        disabled={isConnected && (isPending || amount === null || choice === null)}
        className={`w-full py-3 rounded-lg font-bebas text-xl tracking-wider transition-all flex items-center justify-center gap-2 ${
          isConnected && (isPending || amount === null || choice === null)
          ? 'bg-[#1a1a1a] text-white/20 cursor-not-allowed'
          : 'bg-gradient-to-b from-bitcoin to-[#e07800] text-black shadow-[0_0_20px_rgba(247,147,26,0.4)]'
        }`}
      >
        {isPending ? (
          <>
            <span className="animate-spin">🪙</span>
            FLIPPING...
          </>
        ) : (
          <>
            {!isConnected ? 'CONNECT WALLET' : '🎲 FLIP!'}
          </>
        )}
      </button>
    </div>
  );
}
