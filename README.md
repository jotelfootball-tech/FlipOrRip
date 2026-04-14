# FlipOrRip 🪙

Flip your STX. Double or Dust.

A Stacks blockchain-based coin flip betting game built with React, Vite, and TailwindCSS.

## Features
- Connect with Hiro Wallet
- Bet between 0.5 and 10 STX
- Animated Coin Flipping mechanism
- Smart Contract handles payouts automatically
- Leaderboard & Global Stats connected directly to the blockchain

## Prerequisites
- Node.js (v16+)
- Stacks Wallet (Hiro Wallet) extension installed in your browser.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

## Smart Contract Deployment

This project uses Clarity smart contracts to manage the game logic and STX payouts on the Stacks blockchain. The contract code is located at `contracts/flip-or-rip.clar`.

### Deploying via Stacks Explorer Sandbox
1. Go to the [Stacks Explorer Sandbox](https://explorer.hiro.so/sandbox/deploy?chain=testnet).
2. Connect your Hiro Wallet (ensure it is on the **Testnet** network).
3. Name your contract: `flip-or-rip`
4. Copy the entire contents of `contracts/flip-or-rip.clar` into the "Clarity Body" section.
5. Click **Deploy**.
6. A wallet popup will prompt you to confirm the transaction.
7. Once the contract is confirmed on the testnet, copy the contract address (e.g., `ST123...`).
8. Update `src/utils/stacks.js` with your deployed `CONTRACT_ADDRESS`.

### Admin Action: Funding the Contract
For the game to pay out winners 2x their bet, the smart contract needs an initial STX balance (the pool).
- After deployment, connect to the Sandbox "Write & Execute" tab.
- Call the `fund-contract` function with an `amount` (e.g., `100000000` microSTX = 100 STX).
- Confirm the transaction. Now the game is ready to play!

## Tech Stack
- Frontend: React + Vite
- Styles: TailwindCSS
- Blockchain: Stacks / Clarity
- Wallet: `@stacks/connect`
