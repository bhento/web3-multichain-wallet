import { BrowserProvider } from 'ethers'

// Cek apakah MetaMask (atau provider EIP-1193) tersedia
export const isMetaMaskInstalled = () => {
  return typeof window !== 'undefined' && Boolean(window.ethereum)
}

// Minta akses akun ke MetaMask
export const requestAccounts = async () => {
  if (!isMetaMaskInstalled()) {
    throw new Error('WALLET_NOT_INSTALLED')
  }
  // eth_requestAccounts akan memunculkan popup MetaMask jika belum connect
  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
  return accounts
}

// Ambil akun yang sudah terkoneksi tanpa trigger popup
export const getConnectedAccounts = async () => {
  if (!isMetaMaskInstalled()) return []
  const accounts = await window.ethereum.request({ method: 'eth_accounts' })
  return accounts
}

// Buat ethers BrowserProvider dari window.ethereum
export const getProvider = () => {
  if (!isMetaMaskInstalled()) throw new Error('WALLET_NOT_INSTALLED')
  return new BrowserProvider(window.ethereum)
}

// Ambil signer untuk sign transaksi
export const getSigner = async () => {
  const provider = getProvider()
  return provider.getSigner()
}

// Ambil native balance (ETH / MATIC / BNB) dalam satuan ether
export const getNativeBalance = async (address) => {
  const provider = getProvider()
  const balanceWei = await provider.getBalance(address)
  return balanceWei // return BigInt, format di layer atas
}

// Kirim native token
export const sendNativeToken = async (toAddress, amountEther) => {
  const signer = await getSigner()
  const tx = await signer.sendTransaction({
    to: toAddress,
    value: amountEther, // sudah dalam wei (BigInt), parsing di hook
  })
  return tx
}
