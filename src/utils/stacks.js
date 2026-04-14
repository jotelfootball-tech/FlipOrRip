import { AppConfig, UserSession, showConnect } from '@stacks/connect';
import { STACKS_MAINNET, STACKS_TESTNET } from '@stacks/network';

const appConfig = new AppConfig(['store_write', 'publish_data']);

export const userSession = new UserSession({ appConfig });

export const network = STACKS_TESTNET; // Defaulting to testnet for dev

export function authenticate() {
  if (typeof window !== 'undefined' && !window.StacksProvider) {
    alert("Hiro Wallet extension not detected! Please ensure you have the extension installed or are using a compatible browser, otherwise this button will not do anything.");
    return;
  }

  showConnect({
    appDetails: {
      name: 'FlipOrRip',
      icon: window.location.origin + '/coin.svg',
    },
    redirectTo: '/',
    onFinish: () => {
      window.location.reload();
    },
    userSession,
  });
}

export function getUserData() {
  return userSession.loadUserData();
}

export function disconnect() {
  userSession.signUserOut('/');
}

// Ensure you replace this with your actual deployed contract address and name
export const CONTRACT_ADDRESS = 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM'; // generic testnet principal
export const CONTRACT_NAME = 'flip-or-rip';
