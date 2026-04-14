import React from 'react';
import { Coins, Flame } from 'lucide-react';

export default function BetControls({ amount, setAmount, choice, setChoice, onFlip, isPending, isConnected, login }) {
  const amounts = [0.5, 1, 2, 5, 10];

  return (
    <div className="flex flex-col items-center w-full z-10 p-2 mb-24 max-w-lg mx-auto">
      
      {/* Choice Selection */}
      <div className="flex justify-center gap-4 w-full mb-8">
        <button
          onClick={() => setChoice(true)}
          disabled={isPending}
          className={`flex-1 flex flex-col items-center justify-center py-6 rounded-2xl transition-all duration-200 ease-in-out ${
            choice === true 
            ? 'bg-gradient-to-b from-bitcoin to-[#e07800] text-black transform scale-105 shadow-[0_0_30px_rgba(247,147,26,0.6),0_8px_0_rgba(0,0,0,0.4)] border-none' 
            : 'bg-[#111111] border-2 border-[rgba(255,255,255,0.1)] text-white shadow-[0_6px_0_rgba(0,0,0,0.5)]'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          <span className="text-4xl mb-2">👑</span>
          <span className="font-bebas text-[1.8rem] tracking-[0.15em] leading-none">HEADS</span>
          <span className={`text-xs mt-1 ${choice === true ? 'text-black/60' : 'text-white/60'}`}>Pays 2x</span>
        </button>

        <button
          onClick={() => setChoice(false)}
          disabled={isPending}
          className={`flex-1 flex flex-col items-center justify-center py-6 rounded-2xl transition-all duration-200 ease-in-out ${
            choice === false 
            ? 'bg-gradient-to-b from-bitcoin to-[#e07800] text-black transform scale-105 shadow-[0_0_30px_rgba(247,147,26,0.6),0_8px_0_rgba(0,0,0,0.4)] border-none' 
            : 'bg-[#111111] border-2 border-[rgba(255,255,255,0.1)] text-white shadow-[0_6px_0_rgba(0,0,0,0.5)]'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          <span className="text-4xl mb-2">🦅</span>
          <span className="font-bebas text-[1.8rem] tracking-[0.15em] leading-none">TAILS</span>
          <span className={`text-xs mt-1 ${choice === false ? 'text-black/60' : 'text-white/60'}`}>Pays 2x</span>
        </button>
      </div>

      {/* Amount Selection Row */}
      <div className="w-full mb-8">
        <label className="text-white/40 text-xs mb-3 block text-center uppercase tracking-widest font-bold">Select Bet Amount</label>
        <div className="flex justify-center flex-wrap gap-3">
          {amounts.map((amt) => (
            <button
              key={amt}
              onClick={() => setAmount(amt)}
              disabled={isPending}
              className={`px-4 py-2.5 rounded-xl font-bold uppercase tracking-widest transition-all duration-150 ${
                amount === amt 
                ? 'bg-bitcoin border-2 border-bitcoin text-black shadow-[0_0_15px_rgba(247,147,26,0.5)]' 
                : 'bg-[#111111] border-2 border-[rgba(255,255,255,0.1)] text-white/60 hover:text-white hover:border-[rgba(255,255,255,0.3)]'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {amt} <span className="text-[10px]">STX</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Flip Button */}
      <div className="w-full mt-4">
        <button
          onClick={!isConnected ? login : onFlip}
          disabled={isConnected && (isPending || amount === null || choice === null)}
          className={`w-full py-5 rounded-2xl font-bebas text-[2.2rem] tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${
            isConnected && (isPending || amount === null || choice === null)
            ? 'bg-[#1a1a1a] text-[rgba(255,255,255,0.2)] cursor-not-allowed border-none'
            : 'bg-gradient-to-b from-bitcoin to-[#e07800] text-black shadow-[0_0_40px_rgba(247,147,26,0.6),0_8px_0_#7a3d00] active:translate-y-2 active:shadow-[0_0_20px_rgba(247,147,26,0.4),0_0_0_#7a3d00]'
          }`}
        >
          {isPending ? (
            <>
              <span className="animate-spin text-2xl">🪙</span>
              FLIPPING...
            </>
          ) : (
            <>
              {!isConnected ? 'CONNECT WALLET TO FLIP' : '🎲 FLIP!'}
            </>
          )}
        </button>
      </div>

    </div>
  );
}
