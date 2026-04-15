import React, { useState, useEffect } from 'react';
import WalletCard from './components/WalletCard';
import BalanceDisplay from './components/BalanceDisplay';
import SendPayment from './components/SendPayment';
import { useFreighter } from './hooks/useFreighter';
import { useBalance } from './hooks/useBalance';

function App() {
  const { publicKey } = useFreighter();
  const { balance, isLoading, refetch } = useBalance(publicKey);
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Generate 150 random stars
    const newStars = Array.from({ length: 150 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 3 + 1}px`,
      height: `${Math.random() * 3 + 1}px`,
      animationDelay: `${Math.random() * 5}s`,
      duration: `${2 + Math.random() * 4}s`
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center p-4 lg:p-8">
      {/* Animated Starfield Background */}
      <div className="starfield">
        {stars.map((star, i) => (
          <div 
            key={i} 
            className="star" 
            style={{
              top: star.top,
              left: star.left,
              width: star.width,
              height: star.height,
              animationDelay: star.animationDelay,
              '--duration': star.duration
            }}
          />
        ))}
      </div>

      <header className="mb-12 mt-8 text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-heading font-bold mb-3 tracking-tight">
          ✦ Stellar<span className="text-primary"> Pay</span>
        </h1>
        <p className="text-white/50 tracking-[0.2em] uppercase text-sm font-medium">Stellar Testnet</p>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-start relative z-10">
        {/* Left Column: Wallet & Balance */}
        <div className="space-y-6">
          <WalletCard />
          {publicKey && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <BalanceDisplay 
                publicKey={publicKey}
                balance={balance} 
                isLoading={isLoading} 
                refetch={refetch} 
              />
            </div>
          )}
        </div>

        {/* Right Column: Send Payment with Blur Overlay */}
        <div className="relative h-full">
          <div className={!publicKey ? "opacity-50 pointer-events-none blur-sm transition-all duration-500" : "transition-all duration-500"}>
            <SendPayment 
              publicKey={publicKey} 
              balance={balance}
              onShowSuccess={refetch} 
            />
          </div>
          
          {!publicKey && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
              <div className="glass glass-glow p-8 rounded-2xl flex flex-col items-center shadow-2xl">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">Connect to Send</h3>
                <p className="text-white/60 text-sm">Please connect your Freighter wallet to unlock payment features.</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="mt-20 text-white/30 text-sm font-mono text-center pb-8 relative z-10">
        Running on Stellar Testnet — no real funds
      </footer>
    </div>
  );
}

export default App;



