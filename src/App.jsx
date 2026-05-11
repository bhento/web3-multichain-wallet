import { useState } from 'react'
import { useWallet } from './hooks/useWallet.js'
import { useNetwork } from './hooks/useNetwork.js'
import { useToken } from './hooks/useToken.js'
import { SUPPORTED_CHAIN_IDS, getChainConfig } from './config/chains.js'
import { WalletButton } from './components/WalletButton.jsx'
import { NetworkSelector } from './components/NetworkSelector.jsx'
import { BalanceDisplay } from './components/BalanceDisplay.jsx'
import { TokenList } from './components/TokenList.jsx'
import { TransferForm } from './components/TransferForm.jsx'
import { ErrorBanner } from './components/ErrorBanner.jsx'

export default function App() {
  const {
    account,
    nativeBalance,
    isConnected,
    isConnecting,
    isMetaMaskInstalled,
    error: walletError,
    clearError: clearWalletError,
    connectWallet,
    disconnectWallet,
    sendNative,
  } = useWallet()

  const {
    chainId,
    chainConfig,
    isSupported,
    isSwitching,
    networkError,
    clearNetworkError,
    changeNetwork,
  } = useNetwork()

  const {
    tokens,
    tokenBalances,
    isLoadingBalances,
    tokenError,
    clearTokenError,
    previewToken,
    addCustomToken,
    removeToken,
    sendToken,
    refreshAllBalances,
  } = useToken(account, chainId)

  const [selectedToken, setSelectedToken] = useState(null)

  const activeError = walletError || networkError || tokenError
  const clearActiveError = () => {
    clearWalletError()
    clearNetworkError()
    clearTokenError()
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-icon">⬡</div>
          <h1 className="brand-name">Web3 Wallet</h1>
        </div>
        <div className="header-controls">
          {isConnected && (
            <NetworkSelector
              chainId={chainId}
              isSupported={isSupported}
              isSwitching={isSwitching}
              onSwitch={changeNetwork}
            />
          )}
          <WalletButton
            account={account}
            isConnected={isConnected}
            isConnecting={isConnecting}
            isMetaMaskInstalled={isMetaMaskInstalled}
            onConnect={connectWallet}
            onDisconnect={disconnectWallet}
          />
        </div>
      </header>

      <ErrorBanner message={activeError} onClose={clearActiveError} />

      <main className="app-main">
        {!isConnected ? (
          <div className="landing">
            <div className="landing-icon">🦊</div>
            <h2>Multi-Chain Wallet</h2>
            <p>Kelola ETH, MATIC, BNB dan token ERC-20 dalam satu tempat.</p>
            <ul className="feature-list">
              <li>✓ Ethereum, Polygon, BSC, Arbitrum, Optimism</li>
              <li>✓ Transfer native & ERC-20</li>
              <li>✓ Custom token address</li>
              <li>✓ Real-time balance</li>
            </ul>
            {!isMetaMaskInstalled && (
              <p className="warning-text">
                MetaMask tidak terdeteksi.{' '}
                <a href="https://metamask.io/download/" target="_blank" rel="noopener noreferrer">
                  Install MetaMask
                </a>{' '}
                untuk melanjutkan.
              </p>
            )}
            <button
              className="btn btn-primary btn-large"
              onClick={connectWallet}
              disabled={isConnecting || !isMetaMaskInstalled}
            >
              {isConnecting ? 'Menghubungkan...' : 'Connect MetaMask'}
            </button>
          </div>
        ) : !isSupported ? (
          <div className="unsupported-network">
            <div className="unsupported-icon">⚠️</div>
            <h2>Network Tidak Didukung</h2>
            <p>Chain #{chainId} belum didukung. Pilih network yang tersedia:</p>
            <div className="network-buttons">
              {SUPPORTED_CHAIN_IDS.map((id) => (
                <button
                  key={id}
                  className="btn btn-secondary"
                  onClick={() => changeNetwork(id)}
                  disabled={isSwitching}
                >
                  Switch ke {getChainConfig(id).shortName}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="dashboard">
            <div className="dashboard-left">
              <BalanceDisplay
                account={account}
                nativeBalance={nativeBalance}
                chainConfig={chainConfig}
              />
              <TokenList
                tokens={tokens}
                tokenBalances={tokenBalances}
                isLoadingBalances={isLoadingBalances}
                onPreviewToken={previewToken}
                onAddToken={addCustomToken}
                onRemoveToken={removeToken}
                onSelectToken={setSelectedToken}
                selectedToken={selectedToken}
              />
            </div>
            <div className="dashboard-right">
              <TransferForm
                selectedToken={selectedToken}
                chainConfig={chainConfig}
                nativeBalance={nativeBalance}
                tokenBalances={tokenBalances}
                onSendNative={sendNative}
                onSendToken={sendToken}
                onClearToken={() => setSelectedToken(null)}
              />
              <button
                className="btn btn-ghost btn-full"
                onClick={refreshAllBalances}
                disabled={isLoadingBalances}
              >
                {isLoadingBalances ? 'Memuat...' : '↻ Refresh Balances'}
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Web3 Multi-Chain Wallet · Powered by ethers.js v6</p>
      </footer>
    </div>
  )
}
