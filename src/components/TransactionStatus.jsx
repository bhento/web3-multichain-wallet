import { getTxUrl } from '../utils/formatters.js'

// Status: 'pending' | 'success' | 'failed'
export const TransactionStatus = ({ tx, status, explorerUrl, onClose }) => {
  if (!tx && !status) return null

  const statusConfig = {
    pending: { label: 'Transaksi Dikirim', color: '#F0B90B', icon: '⏳' },
    success: { label: 'Transaksi Berhasil', color: '#00C781', icon: '✅' },
    failed: { label: 'Transaksi Gagal', color: '#FF4949', icon: '❌' },
  }

  const config = statusConfig[status] || statusConfig.pending

  return (
    <div className="tx-status" style={{ borderColor: config.color }}>
      <div className="tx-status-header">
        <span className="tx-icon">{config.icon}</span>
        <span className="tx-label" style={{ color: config.color }}>
          {config.label}
        </span>
        {onClose && (
          <button className="btn-icon" onClick={onClose}>
            ×
          </button>
        )}
      </div>

      {tx?.hash && (
        <div className="tx-hash">
          <span className="tx-hash-label">Tx Hash:</span>
          <a
            href={getTxUrl(tx.hash, explorerUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="tx-hash-link"
          >
            {tx.hash.slice(0, 10)}...{tx.hash.slice(-8)}
          </a>
        </div>
      )}

      {status === 'pending' && (
        <div className="tx-progress">
          <div className="progress-bar" />
        </div>
      )}
    </div>
  )
}
