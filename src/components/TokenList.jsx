import { useState } from 'react'
import { formatBalance } from '../utils/formatters.js'

export const TokenList = ({
  tokens,
  tokenBalances,
  isLoadingBalances,
  onPreviewToken,
  onAddToken,
  onRemoveToken,
  onSelectToken,
  selectedToken,
}) => {
  const [inputAddress, setInputAddress] = useState('')
  const [preview, setPreview] = useState(null)   // { address, name, symbol, decimals }
  const [isSearching, setIsSearching] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [formError, setFormError] = useState('')

  const resetForm = () => {
    setInputAddress('')
    setPreview(null)
    setFormError('')
  }

  const handleSearch = async () => {
    const addr = inputAddress.trim()
    if (!addr) return
    setIsSearching(true)
    setPreview(null)
    setFormError('')
    try {
      const info = await onPreviewToken(addr)
      setPreview(info)
    } catch (err) {
      setFormError(err.message)
    } finally {
      setIsSearching(false)
    }
  }

  const handleConfirmAdd = async () => {
    if (!preview) return
    setIsAdding(true)
    setFormError('')
    try {
      await onAddToken(preview.address)
      resetForm()
    } catch (err) {
      setFormError(err.message)
    } finally {
      setIsAdding(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !preview) handleSearch()
  }

  return (
    <div className="card token-list-card">
      <div className="card-header">
        <h3>Token ERC-20</h3>
        {isLoadingBalances && <span className="spinner-small" />}
      </div>

      <div className="token-items">
        {tokens.length === 0 && (
          <p className="empty-state">Tidak ada token. Tambahkan di bawah.</p>
        )}
        {tokens.map((token) => (
          <div
            key={token.address}
            className={`token-item ${selectedToken?.address === token.address ? 'token-item--selected' : ''}`}
            onClick={() => onSelectToken(selectedToken?.address === token.address ? null : token)}
          >
            <div className="token-logo" style={{ background: token.logoColor || '#888' }}>
              {token.symbol.slice(0, 2)}
            </div>
            <div className="token-info">
              <span className="token-symbol">{token.symbol}</span>
              <span className="token-name">{token.name}</span>
            </div>
            <div className="token-balance">
              {isLoadingBalances ? '...' : formatBalance(tokenBalances[token.address] ?? '0')}
            </div>
            <button
              className="btn-icon btn-icon--remove"
              onClick={(e) => {
                e.stopPropagation()
                onRemoveToken(token.address)
                if (selectedToken?.address === token.address) onSelectToken(null)
              }}
              title="Hapus token"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Form tambah token — dua langkah: cari → preview → konfirmasi */}
      <div className="add-token-form">
        <div className="add-token-input-row">
          <input
            type="text"
            placeholder="Contract address token (0x...)"
            value={inputAddress}
            onChange={(e) => {
              setInputAddress(e.target.value)
              if (preview) setPreview(null)
              if (formError) setFormError('')
            }}
            onKeyDown={handleKeyDown}
            className="input-field"
            disabled={isSearching || isAdding}
          />
          {!preview ? (
            <button
              className="btn btn-secondary"
              onClick={handleSearch}
              disabled={isSearching || !inputAddress.trim()}
            >
              {isSearching ? '...' : 'Cari'}
            </button>
          ) : (
            <button className="btn btn-ghost" onClick={resetForm} title="Batal">
              ×
            </button>
          )}
        </div>

        {/* Token preview card */}
        {preview && (
          <div className="token-preview">
            <div className="token-preview-info">
              <span className="token-preview-symbol">{preview.symbol}</span>
              <span className="token-preview-name">{preview.name}</span>
            </div>
            <span className="token-preview-decimals">{preview.decimals} decimals</span>
            <button
              className="btn btn-primary"
              onClick={handleConfirmAdd}
              disabled={isAdding}
            >
              {isAdding ? 'Menambahkan...' : '+ Tambah'}
            </button>
          </div>
        )}

        {formError && <p className="error-text">{formError}</p>}
      </div>
    </div>
  )
}
