// Chain configuration — tambah chain baru cukup dengan satu entry di sini.
// chainIdHex harus sesuai standar MetaMask (hexadecimal).
export const CHAINS = {
  1: {
    chainId: 1,
    chainIdHex: '0x1',
    name: 'Ethereum Mainnet',
    shortName: 'Ethereum',
    symbol: 'ETH',
    decimals: 18,
    rpcUrl: 'https://eth.llamarpc.com',
    blockExplorer: 'https://etherscan.io',
    logoColor: '#627EEA',
  },
  137: {
    chainId: 137,
    chainIdHex: '0x89',
    name: 'Polygon Mainnet',
    shortName: 'Polygon',
    symbol: 'MATIC',
    decimals: 18,
    rpcUrl: 'https://polygon.llamarpc.com',
    blockExplorer: 'https://polygonscan.com',
    logoColor: '#8247E5',
  },
  56: {
    chainId: 56,
    chainIdHex: '0x38',
    name: 'BNB Smart Chain',
    shortName: 'BSC',
    symbol: 'BNB',
    decimals: 18,
    rpcUrl: 'https://bsc-dataseed1.binance.org',
    blockExplorer: 'https://bscscan.com',
    logoColor: '#F0B90B',
  },
  42161: {
    chainId: 42161,
    chainIdHex: '0xa4b1',
    name: 'Arbitrum One',
    shortName: 'Arbitrum',
    symbol: 'ETH',
    decimals: 18,
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    blockExplorer: 'https://arbiscan.io',
    logoColor: '#28A0F0',
  },
  10: {
    chainId: 10,
    chainIdHex: '0xa',
    name: 'Optimism',
    shortName: 'Optimism',
    symbol: 'ETH',
    decimals: 18,
    rpcUrl: 'https://mainnet.optimism.io',
    blockExplorer: 'https://optimistic.etherscan.io',
    logoColor: '#FF0420',
  },
}

export const SUPPORTED_CHAIN_IDS = Object.keys(CHAINS).map(Number)

export const DEFAULT_CHAIN_ID = 1

export const getChainConfig = (chainId) => CHAINS[chainId] || null
