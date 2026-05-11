export const shortenAddress = (address) => {
  if (!address) return ''
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export const formatBalance = (balance, maxDecimals = 6) => {
  if (balance === null || balance === undefined) return '—'
  const num = parseFloat(balance)
  if (isNaN(num)) return '—'
  if (num === 0) return '0'
  if (num < 0.000001 && num > 0) return num.toExponential(2)
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  })
}

export const getTxUrl = (txHash, explorerUrl) => {
  if (!txHash || !explorerUrl) return '#'
  return `${explorerUrl}/tx/${txHash}`
}

export const getAddressUrl = (address, explorerUrl) => {
  if (!address || !explorerUrl) return '#'
  return `${explorerUrl}/address/${address}`
}

// Warna deterministic berdasarkan contract address — unik per token
const TOKEN_COLORS = [
  '#627EEA', '#8247E5', '#F0B90B', '#26A17B', '#2775CA',
  '#F5AC37', '#FF007A', '#00C781', '#28A0F0', '#FF0420',
  '#E84142', '#16C784', '#6E56CF', '#F97316', '#EC4899',
]

export const getTokenColor = (address) => {
  if (!address) return '#888888'
  const index = parseInt(address.slice(2, 6), 16) % TOKEN_COLORS.length
  return TOKEN_COLORS[index]
}
