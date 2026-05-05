import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';
import { syncPendingTasks } from '../services/sync';

export const useNetworkStatus = () => {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = !!state.isConnected;

      setIsConnected(connected);

      if (connected) {
        syncPendingTasks(); // 🔥 AUTO SYNC
      }
    });

    return () => unsubscribe();
  }, []);

  return isConnected;
};