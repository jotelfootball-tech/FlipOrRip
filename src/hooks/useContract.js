import { useState, useCallback } from 'react';
import { openContractCall } from '@stacks/connect';
import { uintCV, boolCV, principalCV } from '@stacks/transactions';
import { network, CONTRACT_ADDRESS, CONTRACT_NAME } from '../utils/stacks';
import { fetchCallReadOnlyFunction } from '@stacks/transactions';

export function useContract(userData) {
  const [isPending, setIsPending] = useState(false);

  const flipCoin = useCallback(async (choice, amountStx, onSuccess, onError) => {
    setIsPending(true);
    const amountMicroStx = Math.floor(amountStx * 1000000);

    const functionArgs = [
      boolCV(choice), // true = heads, false = tails
      uintCV(amountMicroStx),
    ];

    const options = {
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'flip-coin',
      functionArgs,
      network,
      postConditionMode: 0x01, // Allow contract to transfer (Allow mode is typically 0x01, but best to use enum `PostConditionMode.Allow`)
      appDetails: {
        name: 'FlipOrRip',
        icon: window.location.origin + '/coin.svg',
      },
      onFinish: (data) => {
        setIsPending(false);
        if(onSuccess) onSuccess(data);
      },
      onCancel: () => {
        setIsPending(false);
        if(onError) onError('Transaction cancelled');
      },
    };

    await openContractCall(options);
  }, []);

  const getGlobalStats = useCallback(async () => {
    const options = {
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'get-global-stats',
      functionArgs: [],
      network,
      senderAddress: CONTRACT_ADDRESS,
    };
    try {
      const result = await fetchCallReadOnlyFunction(options);
      return result;
    } catch (e) {
      console.error(e);
      return null;
    }
  }, []);

  const getLeaderboard = useCallback(async (address) => {
    if (!address) return null;
    const options = {
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'get-leaderboard',
      functionArgs: [principalCV(address)],
      network,
      senderAddress: address,
    };
    try {
      const result = await fetchCallReadOnlyFunction(options);
      return result;
    } catch (e) {
      console.error(e);
      return null;
    }
  }, []);

  return { flipCoin, getGlobalStats, getLeaderboard, isPending };
}
