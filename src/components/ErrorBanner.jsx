export const ErrorBanner = ({ message, onClose }) => {
  if (!message) return null
  return (
    <div className="error-banner">
      <span>{message}</span>
      {onClose && (
        <button className="btn-icon" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  )
}
