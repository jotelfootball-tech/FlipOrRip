import { AppConfig, UserSession, showConnect } from '@stacks/connect';
import { STACKS_MAINNET, STACKS_TESTNET } from '@stacks/network';

const appConfig = new AppConfig(['store_write', 'publish_data']);

export const userSession = new UserSession({ appConfig });

export const network = STACKS_TESTNET;

export function authenticate(walletId) {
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

export const CONTRACT_ADDRESS = 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM';
export const CONTRACT_NAME = 'flip-or-rip';

export const SUPPORTED_WALLETS = [
  {
    id: 'hiro',
    name: 'Hiro Wallet',
    icon: 'https://www.hiro.so/wallet/images/hiro-logo-only.png',
    detect: () => typeof window !== 'undefined' && !!window.StacksProvider
  },
  {
    id: 'xverse',
    name: 'Xverse Wallet',
    icon: 'https://www.xverse.app/favicon.ico',
    detect: () => typeof window !== 'undefined' && !!window.bitcoin
  },
  {
    id: 'leather',
    name: 'Leather Wallet',
    icon: 'https://leather.io/favicon.ico',
    detect: () => typeof window !== 'undefined' && !!window.btc
  }
];

export function detectAvailableWallets() {
  return SUPPORTED_WALLETS.filter(wallet => wallet.detect());
}

export async function getStacksProvider() {
  if (typeof window === 'undefined') return null;
  
  if (window.StacksProvider) {
    return window.StacksProvider;
  }
  
  if (window.bitcoin?.providers) {
    for (const provider of window.bitcoin.providers) {
      if (provider.name === 'Xverse') {
        return provider;
      }
    }
  }
  
  if (window.btc?.providers) {
    for (const provider of window.btc.providers) {
      if (provider.name === 'Leather') {
        return provider;
      }
    }
  }
  
  return null;
}
