import { useState, useEffect, useCallback, useMemo } from 'react'
import { getDefaultTokens } from '../config/tokens.js'
import {
  getTokenBalance,
  getTokenInfo,
  transferToken,
  validateTokenAddress,
} from '../services/tokenService.js'
import { getTokenColor } from '../utils/formatters.js'
import { useLocalStorage } from './useLocalStorage.js'

export const useToken = (account, chainId) => {
  // Custom tokens persisted per chain: { [chainId]: TokenEntry[] }
  const [customTokensByChain, setCustomTokensByChain] = useLocalStorage('w3_custom_tokens', {})
  const [tokenBalances, setTokenBalances] = useState({})
  const [isLoadingBalances, setIsLoadingBalances] = useState(false)
  const [error, setError] = useState(null)

  const customTokens = useMemo(
    () => (chainId ? customTokensByChain[chainId] || [] : []),
    [customTokensByChain, chainId]
  )

  // Merge defaults + custom; custom tokens yang duplikat dengan defaults diabaikan
  const tokens = useMemo(() => {
    if (!chainId) return []
    const defaults = getDefaultTokens(chainId)
    const defaultAddrs = new Set(defaults.map((t) => t.address.toLowerCase()))
    const uniqueCustom = customTokens.filter((t) => !defaultAddrs.has(t.address.toLowerCase()))
    return [...defaults, ...uniqueCustom]
  }, [chainId, customTokens])

  // Reset balances saat chain berubah
  useEffect(() => {
    setTokenBalances({})
  }, [chainId])

  const refreshAllBalances = useCallback(async () => {
    if (!account || !chainId || tokens.length === 0) return
    setIsLoadingBalances(true)
    const balanceMap = {}
    await Promise.allSettled(
      tokens.map(async (token) => {
        try {
          const result = await getTokenBalance(token.address, account)
          balanceMap[token.address] = result.formatted
        } catch {
          balanceMap[token.address] = '0'
        }
      })
    )
    setTokenBalances(balanceMap)
    setIsLoadingBalances(false)
  }, [account, chainId, tokens])

  useEffect(() => {
    if (account && chainId) refreshAllBalances()
  }, [account, chainId, refreshAllBalances])

  // Preview token info sebelum user konfirmasi penambahan
  const previewToken = useCallback(
    async (tokenAddress) => {
      const alreadyAdded = tokens.some(
        (t) => t.address.toLowerCase() === tokenAddress.toLowerCase()
      )
      if (alreadyAdded) throw new Error('Token sudah ada dalam daftar.')

      const isValid = await validateTokenAddress(tokenAddress)
      if (!isValid) throw new Error('Bukan kontrak ERC-20 yang valid.')

      return getTokenInfo(tokenAddress)
    },
    [tokens]
  )

  // Tambah custom token — panggil setelah user konfirmasi preview
  const addCustomToken = useCallback(
    async (tokenAddress) => {
      setError(null)
      try {
        const alreadyAdded = tokens.some(
          (t) => t.address.toLowerCase() === tokenAddress.toLowerCase()
        )
        if (alreadyAdded) throw new Error('Token sudah ada dalam daftar.')

        const isValid = await validateTokenAddress(tokenAddress)
        if (!isValid) throw new Error('Bukan kontrak ERC-20 yang valid.')

        const info = await getTokenInfo(tokenAddress)
        const newToken = { ...info, logoColor: getTokenColor(tokenAddress) }

        setCustomTokensByChain((prev) => ({
          ...prev,
          [chainId]: [...(prev[chainId] || []), newToken],
        }))

        try {
          const result = await getTokenBalance(tokenAddress, account)
          setTokenBalances((prev) => ({ ...prev, [tokenAddress]: result.formatted }))
        } catch {
          setTokenBalances((prev) => ({ ...prev, [tokenAddress]: '0' }))
        }

        return newToken
      } catch (err) {
        setError(err.message)
        throw err
      }
    },
    [tokens, account, chainId, setCustomTokensByChain]
  )

  // Hapus token — default tokens hilang hanya sampai reload; custom tokens hapus permanen
  const removeToken = useCallback(
    (tokenAddress) => {
      const addrLower = tokenAddress.toLowerCase()
      const isDefault = getDefaultTokens(chainId).some(
        (t) => t.address.toLowerCase() === addrLower
      )

      if (!isDefault) {
        setCustomTokensByChain((prev) => ({
          ...prev,
          [chainId]: (prev[chainId] || []).filter(
            (t) => t.address.toLowerCase() !== addrLower
          ),
        }))
      }

      setTokenBalances((prev) => {
        const next = { ...prev }
        const key = Object.keys(next).find((k) => k.toLowerCase() === addrLower)
        if (key) delete next[key]
        return next
      })
    },
    [chainId, setCustomTokensByChain]
  )

  const sendToken = useCallback(
    async (tokenAddress, toAddress, amount) => {
      setError(null)
      try {
        const token = tokens.find((t) => t.address.toLowerCase() === tokenAddress.toLowerCase())
        if (!token) throw new Error('Token tidak ditemukan.')

        const tx = await transferToken(tokenAddress, toAddress, amount, token.decimals)

        const result = await getTokenBalance(tokenAddress, account)
        setTokenBalances((prev) => ({ ...prev, [tokenAddress]: result.formatted }))

        return tx
      } catch (err) {
        if (err.code === 4001 || err.code === 'ACTION_REJECTED') {
          throw new Error('Transaksi ditolak oleh user.')
        }
        throw err
      }
    },
    [tokens, account]
  )

  return {
    tokens,
    tokenBalances,
    isLoadingBalances,
    tokenError: error,
    clearTokenError: () => setError(null),
    previewToken,
    addCustomToken,
    removeToken,
    sendToken,
    refreshAllBalances,
  }
}
