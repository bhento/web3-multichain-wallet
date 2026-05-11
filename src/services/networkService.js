import { CHAINS } from '../config/chains.js'

// Ambil chainId saat ini dari MetaMask
export const getCurrentChainId = async () => {
  if (!window.ethereum) throw new Error('WALLET_NOT_INSTALLED')
  const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' })
  return parseInt(chainIdHex, 16)
}

// Switch ke chain yang sudah ada di MetaMask
export const switchNetwork = async (chainId) => {
  const chain = CHAINS[chainId]
  if (!chain) throw new Error('UNSUPPORTED_CHAIN')

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: chain.chainIdHex }],
    })
  } catch (error) {
    // Error code 4902: chain belum ada di wallet — tambahkan dulu
    if (error.code === 4902) {
      await addNetwork(chainId)
    } else {
      throw error
    }
  }
}

// Tambahkan chain baru ke MetaMask
export const addNetwork = async (chainId) => {
  const chain = CHAINS[chainId]
  if (!chain) throw new Error('UNSUPPORTED_CHAIN')

  await window.ethereum.request({
    method: 'wallet_addEthereumChain',
    params: [
      {
        chainId: chain.chainIdHex,
        chainName: chain.name,
        nativeCurrency: {
          name: chain.symbol,
          symbol: chain.symbol,
          decimals: chain.decimals,
        },
        rpcUrls: [chain.rpcUrl],
        blockExplorerUrls: [chain.blockExplorer],
      },
    ],
  })
}

// Subscribe ke event perubahan network
export const onChainChanged = (callback) => {
  if (!window.ethereum) return () => {}
  const handler = (chainIdHex) => callback(parseInt(chainIdHex, 16))
  window.ethereum.on('chainChanged', handler)
  // Kembalikan fungsi unsubscribe
  return () => window.ethereum.removeListener('chainChanged', handler)
}

// Subscribe ke event perubahan akun
export const onAccountsChanged = (callback) => {
  if (!window.ethereum) return () => {}
  window.ethereum.on('accountsChanged', callback)
  return () => window.ethereum.removeListener('accountsChanged', callback)
}
