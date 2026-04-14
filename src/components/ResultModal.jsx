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
    <div className={`fixed inset-0 flex items-center justify-center z-[100] p-4 ${
      isWin ? 'bg-green-900/60' : 'bg-red-900/60'
    } backdrop-blur-sm`}>
      <div 
        className={`w-full max-w-xs p-6 rounded-2xl text-center transform animate-pop-in border-2 ${
          isWin 
          ? 'bg-[#080808] border-green-500 shadow-[0_0_40px_rgba(74,222,128,0.4)]' 
          : 'bg-[#080808] border-red-500 shadow-[0_0_40px_rgba(239,68,68,0.4)]'
        }`}
      >
        <div className="text-5xl mb-2">
          {isWin ? '🎉' : '💀'}
        </div>
        <h2 className={`text-4xl font-bebas mb-1 uppercase tracking-wider ${isWin ? 'text-green-500' : 'text-red-500'}`}>
          {isWin ? 'DOUBLED!' : 'RIPPED!'}
        </h2>
        
        <p className={`text-lg font-bold mb-4 ${isWin ? 'text-green-400' : 'text-red-400'}`}>
          {isWin ? `+${amount * 2} STX` : `-${amount} STX`}
        </p>

        <button 
          onClick={onClose}
          className={`w-full py-2 rounded-lg font-bebas text-sm tracking-wider ${
            isWin ? 'bg-green-500 text-black' : 'bg-red-500 text-white'
          }`}
        >
          {isWin ? 'NICE!' : 'TRY AGAIN'}
        </button>
      </div>
    </div>
  );
}
