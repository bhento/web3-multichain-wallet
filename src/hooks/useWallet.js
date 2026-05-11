import { useState, useEffect, useCallback } from 'react'
import { formatEther, parseEther } from 'ethers'
import {
  isMetaMaskInstalled,
  requestAccounts,
  getConnectedAccounts,
  getNativeBalance,
  sendNativeToken,
} from '../services/walletService.js'
import { onAccountsChanged } from '../services/networkService.js'

export const useWallet = () => {
  const [account, setAccount] = useState(null)
  const [nativeBalance, setNativeBalance] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState(null)

  const clearError = () => setError(null)

  // Refresh balance untuk akun aktif
  const refreshBalance = useCallback(async (addr) => {
    if (!addr) return
    try {
      const balanceWei = await getNativeBalance(addr)
      setNativeBalance(formatEther(balanceWei))
    } catch {
      setNativeBalance(null)
    }
  }, [])

  // Connect wallet — trigger MetaMask popup
  const connectWallet = useCallback(async () => {
    setIsConnecting(true)
    setError(null)
    try {
      const accounts = await requestAccounts()
      if (accounts.length > 0) {
        setAccount(accounts[0])
        await refreshBalance(accounts[0])
      }
    } catch (err) {
      if (err.message === 'WALLET_NOT_INSTALLED') {
        setError('MetaMask tidak terinstall. Silakan install MetaMask terlebih dahulu.')
      } else if (err.code === 4001) {
        // User menolak koneksi
        setError('Koneksi ditolak oleh user.')
      } else {
        setError('Gagal menghubungkan wallet: ' + err.message)
      }
    } finally {
      setIsConnecting(false)
    }
  }, [refreshBalance])

  // Disconnect (MetaMask tidak support programmatic disconnect, kita hanya reset state)
  const disconnectWallet = useCallback(() => {
    setAccount(null)
    setNativeBalance(null)
  }, [])

  // Kirim native token
  const sendNative = useCallback(
    async (toAddress, amountEther) => {
      setError(null)
      try {
        const amountWei = parseEther(amountEther.toString())
        const tx = await sendNativeToken(toAddress, amountWei)
        await refreshBalance(account)
        return tx
      } catch (err) {
        if (err.code === 4001 || err.code === 'ACTION_REJECTED') {
          throw new Error('Transaksi ditolak oleh user.')
        }
        throw err
      }
    },
    [account, refreshBalance]
  )

  // Auto-detect akun yang sudah connect saat mount
  useEffect(() => {
    const detectExistingConnection = async () => {
      const accounts = await getConnectedAccounts()
      if (accounts.length > 0) {
        setAccount(accounts[0])
        await refreshBalance(accounts[0])
      }
    }
    detectExistingConnection()
  }, [refreshBalance])

  // Listen perubahan akun dari MetaMask
  useEffect(() => {
    const unsubscribe = onAccountsChanged((accounts) => {
      if (accounts.length === 0) {
        // User disconnect dari MetaMask
        setAccount(null)
        setNativeBalance(null)
      } else {
        setAccount(accounts[0])
        refreshBalance(accounts[0])
      }
    })
    return unsubscribe
  }, [refreshBalance])

  // Refresh balance saat akun berubah
  useEffect(() => {
    if (account) refreshBalance(account)
  }, [account, refreshBalance])

  return {
    account,
    nativeBalance,
    isConnected: Boolean(account),
    isConnecting,
    isMetaMaskInstalled: isMetaMaskInstalled(),
    error,
    clearError,
    connectWallet,
    disconnectWallet,
    sendNative,
    refreshBalance: () => refreshBalance(account),
  }
}
