/**
 * BalanceDisplay Component
 * TODO:
 * - Show current XLM balance
 * - Implement refresh logic
 */

import React, { useState, useEffect } from 'react';

const BalanceDisplay = ({ publicKey, balance, isLoading, refetch }) => {
  const [displayBalance, setDisplayBalance] = useState(0);

  // Count-up animation on first load
  useEffect(() => {
    if (balance && !isNaN(parseFloat(balance))) {
      const target = parseFloat(balance);
      const duration = 1000; // 1 second
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setDisplayBalance(target.toFixed(2));
          clearInterval(timer);
        } else {
          setDisplayBalance(current.toFixed(2));
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    }
  }, [balance]);

  const isUnfunded = balance === "0 (unfunded)";

  if (isLoading && !balance) {
    return (
      <div className="glass p-6 mt-4 animate-pulse">
        <div className="h-4 bg-white/10 rounded w-1/3 mb-2"></div>
        <div className="h-10 bg-white/10 rounded w-1/2"></div>
      </div>
    );
  }

  return (
    <div className="glass p-6 mt-4 relative group">
      <button 
        onClick={refetch}
        className={`absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-all ${isLoading ? 'animate-spin' : ''}`}
        title="Refresh Balance"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>

      <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest">Available Balance</h3>
      
      <div className="flex items-baseline space-x-2 mt-2">
        <span className="text-4xl font-heading font-bold text-primary">
          {isUnfunded ? "0.00" : displayBalance}
        </span>
        <span className="text-xl text-white/40 font-heading">XLM</span>
      </div>

      {isUnfunded && (
        <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
          <p className="text-xs text-red-400 mb-3">Account not yet funded on Testnet.</p>
          <a 
            href={`https://friendbot.stellar.org/?addr=${publicKey}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary/20 hover:bg-primary/30 text-primary text-xs font-bold py-2 px-4 rounded transition-all"
          >
            Fund with Testnet Faucet
          </a>
        </div>
      )}

      {balance === "0" && !isUnfunded && (
         <a 
         href={`https://friendbot.stellar.org/?addr=${publicKey}`}
         target="_blank"
         rel="noopener noreferrer"
         className="mt-4 inline-block bg-primary/20 hover:bg-primary/30 text-primary text-xs font-bold py-2 px-4 rounded transition-all"
       >
         Refill with Friendbot
       </a>
      )}
    </div>
  );
};

export default BalanceDisplay;

