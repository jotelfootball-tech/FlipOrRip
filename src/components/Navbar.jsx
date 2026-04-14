import React, { useState, useEffect } from 'react';
import { useWallet } from '../hooks/useWallet';
import { LogOut, Wallet2, Check } from 'lucide-react';
import { SUPPORTED_WALLETS, detectAvailableWallets } from '../utils/stacks';

function WalletModal({ isOpen, onClose, onSelectWallet }) {
  const [availableWallets, setAvailableWallets] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setAvailableWallets(detectAvailableWallets());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-[#111111] border border-[rgba(247,147,26,0.3)] rounded-2xl p-4 w-full max-w-xs mx-4 shadow-[0_0_40px_rgba(247,147,26,0.3)]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bebas text-xl tracking-widest text-white">SELECT WALLET</h2>
          <button onClick={onClose} className="text-white/40 hover:text-white text-xl">&times;</button>
        </div>
        
        <div className="space-y-2">
          {availableWallets.length > 0 ? (
            availableWallets.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => onSelectWallet(wallet.id)}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] hover:border-bitcoin hover:bg-[rgba(247,147,26,0.1)] transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                  <img src={wallet.icon} alt={wallet.name} className="w-6 h-6 object-contain" onError={(e) => e.target.style.display = 'none'} />
                </div>
                <span className="font-bebas text-base tracking-widest text-white group-hover:text-bitcoin">{wallet.name}</span>
                <Check className="ml-auto text-bitcoin opacity-0 group-hover:opacity-100" size={18} />
              </button>
            ))
          ) : (
            <div className="text-center py-4">
              <p className="text-white/50 text-sm mb-3">No wallets found</p>
              <div className="space-y-2">
                {SUPPORTED_WALLETS.map(wallet => (
                  <a
                    key={wallet.id}
                    href={wallet.id === 'hiro' ? 'https://www.hiro.so/wallet' : wallet.id === 'xverse' ? 'https://www.xverse.app' : 'https://leather.io'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 px-3 rounded-lg bg-bitcoin/10 text-bitcoin hover:bg-bitcoin/20 transition-colors text-xs font-bebas tracking-wider"
                  >
                    GET {wallet.name.toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { isConnected, userData, login, logout } = useWallet();
  const [showModal, setShowModal] = useState(false);

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.substring(0, 4)}...${addr.substring(addr.length - 4)}`;
  };

  const currentAddress = userData?.profile?.stxAddress?.mainnet || userData?.profile?.stxAddress?.testnet || '';

  return (
    <>
      <nav className="w-full flex justify-between items-center py-2 px-4 bg-[rgba(0,0,0,0.9)] backdrop-blur border-b border-white/5 sticky top-0 z-50">
        <div className="flex items-center">
          <span className="font-bebas text-2xl tracking-wide">
            <span className="text-white">FLIP</span>
            <span className="text-bitcoin">OR</span>
            <span className="text-white">RIP</span>
          </span>
        </div>
        
        <div className="flex-shrink-0">
          {!isConnected ? (
            <button 
              onClick={() => setShowModal(true)}
              className="flex justify-center items-center gap-1.5 bg-gradient-to-b from-bitcoin to-[#e07800] text-black font-bebas tracking-widest text-xs px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(247,147,26,0.4)] hover:scale-105 transition-all"
            >
              <Wallet2 size={14} />
              CONNECT
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-[rgba(255,255,255,0.08)] border border-white/10 px-2 py-1 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-white font-mono text-xs">
                  {truncateAddress(currentAddress)}
                </span>
              </div>
              <button 
                onClick={logout}
                className="flex justify-center items-center border border-white/20 text-white/60 p-1 rounded-full hover:border-red-500 hover:text-red-500 transition-colors"
              >
                <LogOut size={12} />
              </button>
            </div>
          )}
        </div>
      </nav>

      <WalletModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        onSelectWallet={(walletId) => {
          setShowModal(false);
          login(walletId);
        }} 
      />
    </>
  );
}
