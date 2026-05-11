import { useState, useEffect, useCallback } from 'react'
import { getCurrentChainId, switchNetwork, onChainChanged } from '../services/networkService.js'
import { getChainConfig, SUPPORTED_CHAIN_IDS } from '../config/chains.js'

export const useNetwork = () => {
  const [chainId, setChainId] = useState(null)
  const [isSwitching, setIsSwitching] = useState(false)
  const [error, setError] = useState(null)

  const chainConfig = chainId ? getChainConfig(chainId) : null
  const isSupported = chainId ? SUPPORTED_CHAIN_IDS.includes(chainId) : false

  // Detect network saat ini
  const detectNetwork = useCallback(async () => {
    try {
      const id = await getCurrentChainId()
      setChainId(id)
    } catch {
      setChainId(null)
    }
  }, [])

  // Switch ke chain target
  const changeNetwork = useCallback(async (targetChainId) => {
    setIsSwitching(true)
    setError(null)
    try {
      await switchNetwork(targetChainId)
      // chainChanged event akan update state otomatis
    } catch (err) {
      if (err.code === 4001 || err.code === 'ACTION_REJECTED') {
        setError('Pergantian network ditolak oleh user.')
      } else if (err.message === 'UNSUPPORTED_CHAIN') {
        setError('Chain tidak didukung.')
      } else {
        setError('Gagal switch network: ' + err.message)
      }
    } finally {
      setIsSwitching(false)
    }
  }, [])

  // Detect network saat pertama kali
  useEffect(() => {
    if (window.ethereum) detectNetwork()
  }, [detectNetwork])

  // Listen event perubahan network dari MetaMask
  useEffect(() => {
    const unsubscribe = onChainChanged((newChainId) => {
      setChainId(newChainId)
    })
    return unsubscribe
  }, [])

  return {
    chainId,
    chainConfig,
    isSupported,
    isSwitching,
    networkError: error,
    clearNetworkError: () => setError(null),
    changeNetwork,
    refreshNetwork: detectNetwork,
  }
}
