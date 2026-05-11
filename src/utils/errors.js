// Mapping error code / message ke pesan yang user-friendly
export const getErrorMessage = (error) => {
  if (!error) return 'Terjadi kesalahan tidak diketahui.'

  const msg = error.message || ''
  const code = error.code

  if (msg === 'WALLET_NOT_INSTALLED') return 'MetaMask belum terinstall. Kunjungi metamask.io untuk menginstall.'
  if (code === 4001 || code === 'ACTION_REJECTED') return 'Aksi ditolak oleh user.'
  if (msg === 'UNSUPPORTED_CHAIN') return 'Network tidak didukung oleh aplikasi ini.'
  if (msg === 'INVALID_ADDRESS') return 'Alamat tidak valid.'
  if (msg.includes('insufficient funds')) return 'Saldo tidak cukup untuk transaksi ini.'
  if (msg.includes('nonce')) return 'Error nonce — coba reset akun di MetaMask.'
  if (msg.includes('gas')) return 'Estimasi gas gagal. Network mungkin sedang sibuk.'
  if (msg.includes('network')) return 'Koneksi network bermasalah. Coba lagi.'

  return msg || 'Terjadi kesalahan tidak diketahui.'
}
