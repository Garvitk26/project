/**
 * Hook for interacting with the Freighter wallet.
 * TODO: 
 * - Implement isConnected check using @stellar/freighter-api
 * - Implement getUserPublicKey function
 * - Handle connection status and errors
 */

import { useState, useEffect, useCallback } from 'react';
import { isConnected, getPublicKey, setAllowed } from "@stellar/freighter-api";

export const useFreighter = () => {
  const [publicKey, setPublicKey] = useState(null);
  const [isInstalled, setIsInstalled] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const checkConnection = useCallback(async () => {
    setIsLoading(true);
    try {
      const connected = await isConnected();
      if (connected) {
        // Only try to get key automatically if already allowed/connected
        const key = await getPublicKey();
        if (key) setPublicKey(key);
      } else {
        setIsInstalled(false);
      }
    } catch (err) {
      console.error("Freighter check failed:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkConnection();
  }, [checkConnection]);

  const connectWallet = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // setAllowed() triggers the Freighter extension popup to request access
      await setAllowed(); 
      const key = await getPublicKey();
      setPublicKey(key);
    } catch (err) {
      console.error("Connection error:", err);
      setError(err.message || "Failed to connect to Freighter. Try opening the extension.");
      if (err.message?.includes("not installed")) {
        setIsInstalled(false);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    setPublicKey(null);
    setError(null);
  };

  return { 
    publicKey, 
    isConnected: !!publicKey, 
    isInstalled,
    isLoading, 
    error,
    connectWallet,
    disconnectWallet
  };
};

