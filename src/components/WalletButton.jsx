import { shortenAddress } from '../utils/formatters.js'

export const WalletButton = ({ account, isConnected, isConnecting, isMetaMaskInstalled, onConnect, onDisconnect }) => {
  if (!isMetaMaskInstalled) {
    return (
      <a
        href="https://metamask.io/download/"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-warning"
      >
        Install MetaMask
      </a>
    )
  }

  if (isConnected) {
    return (
      <div className="wallet-connected">
        <span className="wallet-address">{shortenAddress(account)}</span>
        <button className="btn btn-outline" onClick={onDisconnect}>
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <button className="btn btn-primary" onClick={onConnect} disabled={isConnecting}>
      {isConnecting ? 'Menghubungkan...' : 'Connect Wallet'}
    </button>
  )
}
