import { formatBalance, getAddressUrl } from '../utils/formatters.js'

export const BalanceDisplay = ({ account, nativeBalance, chainConfig }) => {
  if (!account) return null

  const explorerUrl = chainConfig?.blockExplorer
  const symbol = chainConfig?.symbol || 'ETH'

  return (
    <div className="card balance-card">
      <div className="card-header">
        <div className="chain-indicator" style={{ background: chainConfig?.logoColor || '#627EEA' }} />
        <h3>Saldo Native</h3>
      </div>
      <div className="balance-amount">
        <span className="balance-value">
          {nativeBalance !== null ? formatBalance(nativeBalance) : '...'}
        </span>
        <span className="balance-symbol">{symbol}</span>
      </div>
      {explorerUrl && (
        <a
          href={getAddressUrl(account, explorerUrl)}
          target="_blank"
          rel="noopener noreferrer"
          className="link-external"
        >
          Lihat di Explorer →
        </a>
      )}
    </div>
  )
}
