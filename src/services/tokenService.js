import { Contract, formatUnits, parseUnits, isAddress } from 'ethers'
import { ERC20_ABI } from '../config/abi.js'
import { getProvider, getSigner } from './walletService.js'

// Buat instance Contract ERC-20 (read-only jika tanpa signer)
const getTokenContract = async (tokenAddress, withSigner = false) => {
  if (!isAddress(tokenAddress)) throw new Error('INVALID_ADDRESS')
  if (withSigner) {
    const signer = await getSigner()
    return new Contract(tokenAddress, ERC20_ABI, signer)
  }
  const provider = getProvider()
  return new Contract(tokenAddress, ERC20_ABI, provider)
}

// Ambil metadata token (symbol, name, decimals) dari on-chain
export const getTokenInfo = async (tokenAddress) => {
  const contract = await getTokenContract(tokenAddress)
  const [name, symbol, decimals] = await Promise.all([
    contract.name(),
    contract.symbol(),
    contract.decimals(),
  ])
  return { address: tokenAddress, name, symbol, decimals: Number(decimals) }
}

// Ambil balance ERC-20 milik address tertentu
export const getTokenBalance = async (tokenAddress, ownerAddress) => {
  const contract = await getTokenContract(tokenAddress)
  const decimals = await contract.decimals()
  const rawBalance = await contract.balanceOf(ownerAddress)
  return {
    raw: rawBalance,
    formatted: formatUnits(rawBalance, decimals),
    decimals: Number(decimals),
  }
}

// Transfer ERC-20 token
export const transferToken = async (tokenAddress, toAddress, amount, decimals) => {
  const contract = await getTokenContract(tokenAddress, true)
  const amountWei = parseUnits(amount.toString(), decimals)
  const tx = await contract.transfer(toAddress, amountWei)
  return tx
}

// Validasi apakah sebuah address adalah kontrak ERC-20 yang valid
export const validateTokenAddress = async (tokenAddress) => {
  if (!isAddress(tokenAddress)) return false
  try {
    const contract = await getTokenContract(tokenAddress)
    // Coba panggil symbol — jika gagal berarti bukan ERC-20 valid
    await contract.symbol()
    return true
  } catch {
    return false
  }
}
