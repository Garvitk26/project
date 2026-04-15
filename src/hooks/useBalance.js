/**
 * Hook for fetching Stellar account balance from Testnet.
 * TODO:
 * - Initialize Stellar SDK Server for Testnet
 * - Implement fetchBalance function using public key
 * - Handle loading and error states
 */

import { useState, useEffect, useCallback } from 'react';
import * as StellarSdk from "@stellar/stellar-sdk";

const server = new StellarSdk.Horizon.Server('https://horizon-testnet.stellar.org');

export const useBalance = (publicKey) => {
  const [balance, setBalance] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBalance = useCallback(async () => {
    if (!publicKey) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const account = await server.loadAccount(publicKey);
      const nativeBalance = account.balances.find(b => b.asset_type === 'native');
      setBalance(nativeBalance ? nativeBalance.balance : "0");
    } catch (err) {
      if (err.response?.status === 404) {
        setBalance("0 (unfunded)");
      } else {
        console.error("Balance fetch error:", err);
        setError("Could not load balance");
      }
    } finally {
      setIsLoading(false);
    }
  }, [publicKey]);

  useEffect(() => {
    fetchBalance();

    const intervalId = setInterval(() => {
      fetchBalance();
    }, 15000);

    return () => clearInterval(intervalId);
  }, [fetchBalance]);

  return { balance, isLoading, error, refetch: fetchBalance };
};

