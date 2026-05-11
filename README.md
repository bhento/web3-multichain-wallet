# Web3 Multi-Chain Wallet

A web-based crypto wallet that lets you manage digital assets across multiple blockchain networks. Built with React 18 + ethers.js v6 + Vite — lightweight, no heavy dependencies.

## Features

- Connect MetaMask and other browser wallets via ethers.js v6
- Multi-chain support: Ethereum, Polygon, BNB Smart Chain
- View native coin and ERC-20 token balances
- Transfer native coins and ERC-20 tokens
- Real-time transaction status monitoring
- Network preference saved in localStorage
- User-friendly error handling

## Tech Stack

- **React 18** — UI framework
- **ethers.js v6** — Blockchain interaction
- **Vite 5** — Build tool

## Supported Networks

| Network | Chain ID |
|---|---|
| Ethereum Mainnet | 1 |
| Polygon | 137 |
| BNB Smart Chain | 56 |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/   # UI components
├── hooks/        # Custom React hooks
├── services/     # Business logic layer
├── config/       # Chain, token, and ABI config
└── utils/        # Helper functions
```

## Prerequisites

- Node.js 18+
- Browser with MetaMask extension installed
