import { useState } from 'react'
import { isAddress } from 'ethers'
import { TransactionStatus } from './TransactionStatus.jsx'

// Form untuk transfer native token ATAU ERC-20 token
export const TransferForm = ({
  selectedToken,   // null = transfer native, object = transfer ERC-20
  chainConfig,
  nativeBalance,
  tokenBalances,
  onSendNative,
  onSendToken,
  onClearToken,
}) => {
  const [toAddress, setToAddress] = useState('')
  const [amount, setAmount] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [tx, setTx] = useState(null)
  const [txStatus, setTxStatus] = useState(null)
  const [error, setError] = useState('')

  const isNative = !selectedToken
  const symbol = isNative ? (chainConfig?.symbol || 'ETH') : selectedToken?.symbol
  const currentBalance = isNative ? nativeBalance : tokenBalances?.[selectedToken?.address]

  const validate = () => {
    if (!toAddress || !isAddress(toAddress)) {
      setError('Alamat tujuan tidak valid.')
      return false
    }
    const num = parseFloat(amount)
    if (!amount || isNaN(num) || num <= 0) {
      setError('Jumlah harus berupa angka positif.')
      return false
    }
    if (currentBalance && num > parseFloat(currentBalance)) {
      setError('Saldo tidak mencukupi.')
      return false
    }
    return true
  }

  const handleSend = async () => {
    setError('')
    if (!validate()) return

    setIsSending(true)
    setTx(null)
    setTxStatus('pending')

    try {
      let result
      if (isNative) {
        result = await onSendNative(toAddress, amount)
      } else {
        result = await onSendToken(selectedToken.address, toAddress, amount)
      }

      setTx(result)
      // Tunggu konfirmasi 1 blok
      await result.wait(1)
      setTxStatus('success')
      setToAddress('')
      setAmount('')
    } catch (err) {
      setTxStatus('failed')
      setError(err.message || 'Transaksi gagal.')
    } finally {
      setIsSending(false)
    }
  }

  const handleClose = () => {
    setTx(null)
    setTxStatus(null)
    setError('')
  }

  return (
    <div className="card transfer-card">
      <div className="card-header">
        <h3>Transfer</h3>
        {!isNative && (
          <div className="transfer-token-badge">
            <span>{selectedToken.symbol}</span>
            <button className="btn-icon" onClick={onClearToken} title="Kembali ke native">
              ×
            </button>
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Kirim {symbol}</label>
        <p className="form-hint">
          Saldo:{' '}
          {currentBalance !== null && currentBalance !== undefined
            ? `${parseFloat(currentBalance).toLocaleString('en-US', { maximumFractionDigits: 6 })} ${symbol}`
            : '—'}
        </p>
      </div>

      <div className="form-group">
        <label className="form-label">Alamat Tujuan</label>
        <input
          type="text"
          placeholder="0x..."
          value={toAddress}
          onChange={(e) => setToAddress(e.target.value)}
          className="input-field"
          disabled={isSending}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Jumlah ({symbol})</label>
        <div className="input-with-max">
          <input
            type="number"
            placeholder="0.0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-field"
            min="0"
            step="any"
            disabled={isSending}
          />
          {currentBalance && (
            <button
              className="btn-max"
              onClick={() => setAmount(currentBalance)}
              disabled={isSending}
            >
              MAX
            </button>
          )}
        </div>
      </div>

      {error && <p className="error-text">{error}</p>}

      <button
        className="btn btn-primary btn-full"
        onClick={handleSend}
        disabled={isSending || !toAddress || !amount}
      >
        {isSending ? 'Mengirim...' : `Kirim ${symbol}`}
      </button>

      {txStatus && (
        <TransactionStatus
          tx={tx}
          status={txStatus}
          explorerUrl={chainConfig?.blockExplorer}
          onClose={handleClose}
        />
      )}
    </div>
  )
}
