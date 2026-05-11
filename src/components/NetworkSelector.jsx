import { CHAINS } from '../config/chains.js'

export const NetworkSelector = ({ chainId, isSupported, isSwitching, onSwitch }) => {
  const chains = Object.values(CHAINS)

  return (
    <div className="network-selector">
      {!isSupported && chainId && (
        <span className="badge badge-warning">Network tidak didukung</span>
      )}
      <select
        value={chainId || ''}
        onChange={(e) => onSwitch(Number(e.target.value))}
        disabled={isSwitching}
        className="select-network"
      >
        {!isSupported && chainId && (
          <option value={chainId} disabled>
            Chain #{chainId} (Tidak didukung)
          </option>
        )}
        {chains.map((chain) => (
          <option key={chain.chainId} value={chain.chainId}>
            {chain.shortName} ({chain.symbol})
          </option>
        ))}
      </select>
      {isSwitching && <span className="spinner-small" />}
    </div>
  )
}
