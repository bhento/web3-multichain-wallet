// Default token list per chain.
// Tambah token baru cukup dengan append entry ke array chain-nya.
// Tambah chain baru cukup dengan tambah key baru.
export const DEFAULT_TOKENS = {
  // Ethereum Mainnet
  1: [
    {
      address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
      symbol: 'USDT',
      name: 'Tether USD',
      decimals: 6,
      logoColor: '#26A17B',
    },
    {
      address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
      symbol: 'USDC',
      name: 'USD Coin',
      decimals: 6,
      logoColor: '#2775CA',
    },
    {
      address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
      symbol: 'DAI',
      name: 'Dai Stablecoin',
      decimals: 18,
      logoColor: '#F5AC37',
    },
    {
      address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
      symbol: 'WETH',
      name: 'Wrapped Ether',
      decimals: 18,
      logoColor: '#627EEA',
    },
    {
      address: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
      symbol: 'LINK',
      name: 'Chainlink Token',
      decimals: 18,
      logoColor: '#375BD2',
    },
    {
      address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
      symbol: 'WBTC',
      name: 'Wrapped Bitcoin',
      decimals: 8,
      logoColor: '#F7931A',
    },
  ],

  // Polygon Mainnet
  137: [
    {
      address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
      symbol: 'USDT',
      name: 'Tether USD (PoS)',
      decimals: 6,
      logoColor: '#26A17B',
    },
    {
      address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
      symbol: 'USDC',
      name: 'USD Coin (PoS)',
      decimals: 6,
      logoColor: '#2775CA',
    },
    {
      address: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
      symbol: 'DAI',
      name: 'Dai Stablecoin (PoS)',
      decimals: 18,
      logoColor: '#F5AC37',
    },
    {
      address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
      symbol: 'WETH',
      name: 'Wrapped Ether (PoS)',
      decimals: 18,
      logoColor: '#627EEA',
    },
    {
      address: '0x53E0bca35eC356BD5ddDFebbD1Fc0fD03FaBad39',
      symbol: 'LINK',
      name: 'Chainlink Token (PoS)',
      decimals: 18,
      logoColor: '#375BD2',
    },
    {
      address: '0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270',
      symbol: 'WMATIC',
      name: 'Wrapped Matic',
      decimals: 18,
      logoColor: '#8247E5',
    },
  ],

  // BNB Smart Chain
  56: [
    {
      address: '0x55d398326f99059fF775485246999027B3197955',
      symbol: 'USDT',
      name: 'Tether USD (BEP-20)',
      decimals: 18,
      logoColor: '#26A17B',
    },
    {
      address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
      symbol: 'USDC',
      name: 'USD Coin (BEP-20)',
      decimals: 18,
      logoColor: '#2775CA',
    },
    {
      address: '0x1AF3F329e8BE154074D8769D1FFa4eE058B1DBc3',
      symbol: 'DAI',
      name: 'Dai Token (BEP-20)',
      decimals: 18,
      logoColor: '#F5AC37',
    },
    {
      address: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c',
      symbol: 'WBNB',
      name: 'Wrapped BNB',
      decimals: 18,
      logoColor: '#F0B90B',
    },
    {
      address: '0xF8A0BF9cF54Bb92F17374d9e9A321E6a111a51bD',
      symbol: 'LINK',
      name: 'Chainlink Token (BEP-20)',
      decimals: 18,
      logoColor: '#375BD2',
    },
    {
      address: '0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82',
      symbol: 'CAKE',
      name: 'PancakeSwap Token',
      decimals: 18,
      logoColor: '#D1884F',
    },
  ],

  // Arbitrum One
  42161: [
    {
      address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
      symbol: 'USDT',
      name: 'Tether USD (Arb)',
      decimals: 6,
      logoColor: '#26A17B',
    },
    {
      address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
      symbol: 'USDC',
      name: 'USD Coin (Arb)',
      decimals: 6,
      logoColor: '#2775CA',
    },
    {
      address: '0x912CE59144191C1204E64559FE8253a0e49E6548',
      symbol: 'ARB',
      name: 'Arbitrum Token',
      decimals: 18,
      logoColor: '#28A0F0',
    },
    {
      address: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1',
      symbol: 'WETH',
      name: 'Wrapped Ether (Arb)',
      decimals: 18,
      logoColor: '#627EEA',
    },
  ],

  // Optimism
  10: [
    {
      address: '0x94b008aA00579c1307B0EF2c499aD98a8ce58e58',
      symbol: 'USDT',
      name: 'Tether USD (OP)',
      decimals: 6,
      logoColor: '#26A17B',
    },
    {
      address: '0x7F5c764cBc14f9669B88837ca1490cCa17c31607',
      symbol: 'USDC.e',
      name: 'Bridged USDC (OP)',
      decimals: 6,
      logoColor: '#2775CA',
    },
    {
      address: '0x4200000000000000000000000000000000000042',
      symbol: 'OP',
      name: 'Optimism Token',
      decimals: 18,
      logoColor: '#FF0420',
    },
    {
      address: '0x4200000000000000000000000000000000000006',
      symbol: 'WETH',
      name: 'Wrapped Ether (OP)',
      decimals: 18,
      logoColor: '#627EEA',
    },
  ],
}

export const getDefaultTokens = (chainId) => DEFAULT_TOKENS[chainId] || []
