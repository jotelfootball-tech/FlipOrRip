import React, { useEffect } from 'react';

export default function ResultModal({ isOpen, isWin, amount, onClose }) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 flex items-center justify-center z-[100] p-4 backdrop-blur-sm ${
      isWin ? 'bg-green-900/70' : 'bg-red-900/70'
    }`}>
      <div 
        className={`w-full max-w-sm p-8 rounded-3xl text-center transform animate-pop-in border-2 ${
          isWin 
          ? 'bg-[#080808] border-green-500 shadow-[0_0_60px_rgba(74,222,128,0.5)]' 
          : 'bg-[#080808] border-red-500 shadow-[0_0_60px_rgba(239,68,68,0.5)]'
        }`}
      >
        <div className="text-7xl mb-4">
          {isWin ? '🎉' : '💀'}
        </div>
        <h2 className={`text-5xl font-bebas mb-2 uppercase tracking-widest ${isWin ? 'text-green-500' : 'text-red-500'}`}>
          {isWin ? 'DOUBLED!' : 'RIPPED!'}
        </h2>
        
        {isWin ? (
          <p className="text-xl text-green-400 font-bold mb-8">
            You won {amount * 2} STX! 🔥
          </p>
        ) : (
          <p className="text-xl text-red-400 font-bold mb-8">
            You lost {amount} STX. Try again?
          </p>
        )}

        <button 
          onClick={onClose}
          className={`w-full py-3 rounded-xl font-bebas text-lg tracking-widest transition-all hover:scale-105 ${
            isWin ? 'bg-green-500 text-black hover:bg-green-400' : 'bg-red-500 text-white hover:bg-red-400'
          }`}
        >
          {isWin ? 'SWEET!' : 'TRY AGAIN'}
        </button>
        
        <div className="text-white/30 text-xs mt-4">
          View transaction in explorer
        </div>
      </div>
    </div>
  );
}
