import { useState, useEffect } from 'react';
import { userSession, getUserData, authenticate, disconnect } from '../utils/stacks';

export function useWallet() {
  const [userData, setUserData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (userSession.isSignInPending()) {
      userSession.handlePendingSignIn().then((userData) => {
        setUserData(userData);
        setIsConnected(true);
      });
    } else if (userSession.isUserSignedIn()) {
      setUserData(getUserData());
      setIsConnected(true);
    }
  }, []);

  const login = (walletId) => {
    authenticate(walletId);
  };

  const logout = () => {
    disconnect();
    setUserData(null);
    setIsConnected(false);
  };

  return { userData, isConnected, login, logout, userSession };
}
