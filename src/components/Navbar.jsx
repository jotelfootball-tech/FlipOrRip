import React from 'react';
import { useWallet } from '../hooks/useWallet';
import { Wallet, LogOut } from 'lucide-react';

export default function Navbar() {
  const { isConnected, userData, login, logout } = useWallet();

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.substring(0, 4)}...${addr.substring(addr.length - 4)}`;
  };

  const currentAddress = userData?.profile?.stxAddress?.mainnet || userData?.profile?.stxAddress?.testnet || '';

  return (
    <nav className="w-full flex justify-between items-center py-4 px-6 md:px-8 bg-[rgba(0,0,0,0.85)] backdrop-blur border-b border-[rgba(255,255,255,0.08)] sticky top-0 z-50">
      <div className="flex items-center">
        <span className="font-bebas text-4xl tracking-wide">
          <span className="text-white">FLIP</span>
          <span className="text-bitcoin">OR</span>
          <span className="text-white">RIP</span>
        </span>
      </div>
      
      <div className="flex-shrink-0">
        {!isConnected ? (
          <button 
            onClick={login}
            className="flex justify-center items-center gap-2 bg-gradient-to-b from-bitcoin to-[#e07800] text-black font-bebas tracking-widest text-lg px-8 py-2 md:py-3 rounded-full shadow-[0_0_50px_rgba(247,147,26,0.5)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(247,147,26,0.7)] w-full md:w-auto"
          >
            <Wallet size={18} />
            CONNECT WALLET
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] px-3 py-1.5 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-white font-mono text-sm">
                {truncateAddress(currentAddress)}
              </span>
            </div>
            <button 
              onClick={logout}
              className="flex justify-center items-center border border-[rgba(255,255,255,0.2)] text-white p-2 rounded-full transition-colors hover:border-red-500 hover:text-red-500"
            >
              <LogOut size={16} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
