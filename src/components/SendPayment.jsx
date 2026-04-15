/**
 * SendPayment Component
 * TODO:
 * - Form for destination and amount
 * - Validation logic
 * - Call sendXLM utility on submit
 */

import React, { useState, useEffect } from 'react';
import * as StellarSdk from "@stellar/stellar-sdk";
import { sendXLM } from '../utils/sendXLM';

const SendPayment = ({ publicKey, balance, onSuccess }) => {
  const [dest, setDest] = useState('');
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState(null);
  const [txHash, setTxHash] = useState(null);

  const [isValidDest, setIsValidDest] = useState(true);

  // Live validation for destination address
  useEffect(() => {
    if (dest) {
      setIsValidDest(StellarSdk.StrKey.isValidEd25519PublicKey(dest));
    } else {
      setIsValidDest(true);
    }
  }, [dest]);

  const handleMax = () => {
    if (balance) {
      const b = parseFloat(balance);
      const maxVal = Math.max(0, b - 1); // Preserve 1 XLM for reserve/fees
      setAmount(maxVal.toString());
    }
  };

  const resetForm = () => {
    setDest('');
    setAmount('');
    setMemo('');
    setStatus('idle');
    setError(null);
    setTxHash(null);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!dest || !amount || !isValidDest) return;

    setStatus('loading');
    setError(null);

    const result = await sendXLM({
      sourcePublicKey: publicKey,
      destinationAddress: dest,
      amount,
      memo
    });

    if (result.success) {
      setTxHash(result.hash);
      setStatus('success');
      if (onSuccess) onSuccess(); // Refresh balance
    } else {
      setError(result.error);
      setStatus('error');
    }
  };


  if (status === 'success') {
    return (
      <div className="glass p-8 mt-4 text-center space-y-6 animate-in fade-in zoom-in duration-300">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-heading font-bold text-white">Payment Sent!</h3>
          <p className="text-white/40 text-sm break-all font-mono">
            Hash: <a href={`https://stellar.expert/explorer/testnet/tx/${txHash}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{txHash}</a>
          </p>
        </div>
        <button 
          onClick={resetForm}
          className="w-full bg-primary hover:bg-primary/80 text-background font-bold py-3 rounded-lg transition-all"
        >
          Send Another
        </button>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="glass p-8 mt-4 text-center space-y-6 animate-in fade-in zoom-in duration-300">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center border-2 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-heading font-bold text-white">Transaction Failed</h3>
          <p className="text-red-400 text-sm">{error}</p>
        </div>
        <button 
          onClick={() => setStatus('idle')}
          className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-lg transition-all"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSend} className="glass p-6 mt-4 space-y-4 relative group">
      {status === 'loading' && (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-primary font-bold animate-pulse">Broadcasting to Stellar network...</p>
        </div>
      )}

      <h3 className="text-xl font-heading text-gradient">Send Payment</h3>
      
      <div className="space-y-4">
        <div>
          <label className="flex justify-between text-xs uppercase text-white/40 mb-1">
            <span>Destination Address</span>
            {!isValidDest && <span className="text-red-500">Invalid Stellar Key</span>}
          </label>
          <input 
            type="text" 
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            placeholder="G..." 
            className={`w-full bg-white/5 border ${isValidDest ? 'border-white/10' : 'border-red-500'} rounded p-3 focus:border-primary outline-none transition-all font-mono text-sm`}
          />
        </div>

        <div>
          <label className="flex justify-between text-xs uppercase text-white/40 mb-1">
            <span>Amount (XLM)</span>
            {balance && <button type="button" onClick={handleMax} className="text-primary hover:underline lowercase">Use Max</button>}
          </label>
          <input 
            type="number" 
            step="0.0000001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0" 
            className="w-full bg-white/5 border border-white/10 rounded p-3 focus:border-primary outline-none transition-all font-mono text-sm"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs uppercase text-white/40 mb-1">
            <span>Memo (Optional)</span>
            <span className={memo.length === 28 ? 'text-secondary' : ''}>{memo.length}/28</span>
          </label>
          <input 
            type="text" 
            maxLength={28}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="What's this for?" 
            className="w-full bg-white/5 border border-white/10 rounded p-3 focus:border-primary outline-none transition-all text-sm"
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={!publicKey || !dest || !amount || !isValidDest}
        className="w-full bg-secondary hover:bg-secondary/80 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition-all shadow-[0_5px_20px_rgba(124,58,237,0.3)] mt-2"
      >
        Send XLM
      </button>
    </form>
  );
};

export default SendPayment;


