/**
 * WalletCard Component
 * TODO:
 * - Display connection status
 * - Implement "Connect Wallet" button calling Freighter
 * - Apply glassmorphism styling
 */

import React from 'react';
import { useFreighter } from '../hooks/useFreighter';

const WalletCard = () => {
  const { 
    publicKey, 
    isConnected, 
    isInstalled, 
    isLoading, 
    error, 
    connectWallet, 
    disconnectWallet 
  } = useFreighter();

  const truncateKey = (key) => {
    if (!key) return '';
    return `${key.slice(0, 6)}...${key.slice(-6)}`;
  };

  const copyToClipboard = () => {
    if (publicKey) {
      navigator.clipboard.writeText(publicKey);
      // Optional: Add a toast notification here
    }
  };

  if (!isInstalled) {
    return (
      <div className="glass glass-glow p-6 max-w-md w-full border-red-500/30">
        <h2 className="text-2xl mb-4 text-red-500 font-heading">Extension Required</h2>
        <p className="text-white/60 mb-6">
          Freighter wallet is not installed. Please install it to use this dApp.
        </p>
        <a 
          href="https://freighter.app" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block w-full text-center bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-6 rounded-lg transition-all"
        >
          Download Freighter
        </a>
      </div>
    );
  }

  return (
    <div className="glass glass-glow p-6 max-w-md w-full relative group">
      {isConnected && (
        <button 
          onClick={disconnectWallet}
          className="absolute top-4 right-4 text-xs text-white/40 hover:text-red-400 transition-colors"
        >
          Disconnect
        </button>
      )}

      <h2 className="text-2xl mb-4 text-gradient">Wallet</h2>

      {isLoading ? (
        <div className="animate-pulse flex space-x-4">
          <div className="flex-1 space-y-4 py-1">
            <div className="h-4 bg-white/10 rounded w-3/4"></div>
            <div className="h-10 bg-white/10 rounded"></div>
          </div>
        </div>
      ) : isConnected ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
            <span className="text-xs uppercase tracking-widest text-green-500 font-bold">Connected</span>
          </div>
          
          <div className="flex items-center justify-between bg-black/20 p-3 rounded-lg border border-white/5">
            <code className="text-primary font-mono text-sm">{truncateKey(publicKey)}</code>
            <button 
              onClick={copyToClipboard}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="Copy Address"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>

          <p className="text-xs text-white/40 italic">Ready for Testnet payments</p>
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-white/60">Connect your Freighter wallet to authorize payments on the Stellar Testnet.</p>
          {error && <p className="text-red-400 text-xs">{error}</p>}
          <button 
            onClick={connectWallet}
            className="w-full bg-primary hover:bg-primary/80 text-background font-bold py-3 px-6 rounded-lg transition-all hover:shadow-[0_0_20px_rgba(0,212,170,0.4)]"
          >
            Connect Wallet
          </button>
        </div>
      )}
    </div>
  );
};

export default WalletCard;

