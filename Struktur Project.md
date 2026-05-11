Struktur Project                                       
                                                           
  belajarWeb3/                                             
  ├── index.html                                           
  ├── package.json                                         
  ├── vite.config.js                                       
  └── src/                                                 
      ├── main.jsx              ← Entry point React        
      ├── App.jsx               ← Root component + state
  orchestration                                            
      ├── index.css             ← Dark theme CSS lengkap 
      ├── config/                                          
      │   ├── chains.js         ← Config ETH / Polygon / 
  BSC (chainId, rpc, explorer)                             
      │   ├── tokens.js         ← Default token list per
  chain (USDT, USDC, DAI)                                  
      │   └── abi.js            ← Minimal ERC-20 ABI     
      ├── services/                                        
      │   ├── walletService.js  ← BrowserProvider,       
  requestAccounts, getNativeBalance, sendNativeToken       
      │   ├── networkService.js ← switchNetwork,         
  addNetwork, onChainChanged, onAccountsChanged            
      │   └── tokenService.js   ← getTokenBalance,       
  getTokenInfo, transferToken, validateTokenAddress        
      ├── hooks/                                         
      │   ├── useWallet.js      ← State: account, balance, 
  connect/disconnect, sendNative                           
      │   ├── useNetwork.js     ← State: chainId,
  chainConfig, changeNetwork, unsupported detection        
      │   └── useToken.js       ← State: tokens[],       
  balances, addCustomToken, removeToken, sendToken         
      ├── components/                                    
      │   ├── WalletButton.jsx      ← Connect / disconnect 
  / install link                                           
      │   ├── NetworkSelector.jsx   ← Dropdown chain
  switcher                                                 
      │   ├── BalanceDisplay.jsx    ← Native balance     
  (ETH/MATIC/BNB)                                          
      │   ├── TokenList.jsx         ← Daftar ERC-20 + form
  tambah custom token                                      
      │   ├── TransferForm.jsx      ← Form kirim         
  native/ERC-20 + MAX button + validasi                    
      │   ├── TransactionStatus.jsx ← Pending / success /
  failed + link explorer                                   
      │   └── ErrorBanner.jsx       ← Global error display
      └── utils/                                           
          ├── formatters.js     ← shortenAddress,        
  formatBalance, getTxUrl                                  
          └── errors.js         ← Error code → pesan
  user-friendly                                            
                                                         
  ---                                                      
  Cara Menjalankan                                       

  cd belajarWeb3
  npm install
  npm run dev       # Dev server → http://localhost:5173
  npm run build     # Production build                     
  npm run preview   # Preview production build
                                                           
  ---                                                    
  Penjelasan Arsitektur
                       
  ┌─────────────┬───────────────────────────────────────┐
  │    Layer    │            Tanggung Jawab             │  
  ├─────────────┼───────────────────────────────────────┤
  │ /config     │ Data statis: chain params, token      │  
  │             │ addresses, ABI. Tidak ada logic.      │
  ├─────────────┼───────────────────────────────────────┤  
  │             │ Interaksi langsung dengan             │
  │ /services   │ window.ethereum dan ethers.js. Tidak  │  
  │             │ tahu tentang React state.             │
  ├─────────────┼───────────────────────────────────────┤  
  │             │ Jembatan antara services dan UI.      │
  │ /hooks      │ Mengatur state React, error handling, │  
  │             │  dan lifecycle events.                │
  ├─────────────┼───────────────────────────────────────┤  
  │ /components │ Pure UI — hanya terima props, tidak   │
  │             │ akses services langsung.              │  
  ├─────────────┼───────────────────────────────────────┤
  │ /utils      │ Fungsi pure tanpa side-effect: format │  
  │             │  angka, address, URLs.                │  
  └─────────────┴───────────────────────────────────────┘
                                                           
  Flow Data                                              

  MetaMask ← window.ethereum ← services ← hooks ← App.jsx ←
   components                                              
   
  Ethers.js v6 key differences                             
                                                         
  - new BrowserProvider(window.ethereum) (bukan            
  Web3Provider)
  - formatEther, parseEther import langsung dari 'ethers'  
  (bukan ethers.utils.*)                                   
  - BigInt native, bukan BigNumber
                                                           
  ---                                                    
  Fitur Lengkap                                            
                                                         
  - Auto-detect akun & network yang sudah connect saat page
   load                                                    
  - Event listener untuk chainChanged dan accountsChanged —
   UI update otomatis                                      
  - Switch network programmatically + auto-add chain jika
  belum ada di MetaMask                                    
  - Custom token: input address → validasi on-chain → fetch
   info → tampilkan balance                                
  - Transfer native & ERC-20 dengan validasi saldo + tombol
   MAX                                                     
  - TransactionStatus dengan progress bar saat pending,  
  link ke block explorer, close button                     
  - Unsupported network state dengan tombol quick-switch 
  - Error handling terpusat: code 4001 (user reject), 4902 
  (chain not found), dll                                   



  Perubahan yang Dilakukan                                                                         
                                                                                                   
  File Baru                                                                                        
                                                                                                   
  src/hooks/useLocalStorage.js — Reusable hook untuk read/write localStorage dengan JSON           
  serialization. Bisa dipakai di mana saja (foundation untuk fitur persistence).                   
                                                                                                   
  ---                                                       
  Config (scale-ready)
                                                                                                   
  src/config/chains.js — Tambah Arbitrum One (42161) dan Optimism (10). Untuk tambah chain baru
  selanjutnya, cukup 1 entry objek di CHAINS.                                                      
                                                            
  src/config/tokens.js — Setiap chain sekarang punya lebih banyak token default:                   
                                                            
  ┌──────────┬────────────────────────┐                                                            
  │  Chain   │       Token baru       │                     
  ├──────────┼────────────────────────┤
  │ Ethereum │ WETH, LINK, WBTC       │
  ├──────────┼────────────────────────┤
  │ Polygon  │ WETH, LINK, WMATIC     │                                                            
  ├──────────┼────────────────────────┤
  │ BSC      │ WBNB, LINK, CAKE       │                                                            
  ├──────────┼────────────────────────┤                                                            
  │ Arbitrum │ USDT, USDC, ARB, WETH  │
  ├──────────┼────────────────────────┤
  │ Optimism │ USDT, USDC.e, OP, WETH │
  └──────────┴────────────────────────┘

  src/hooks/useToken.js — 3 peningkatan utama:
  1. Persistence: Custom token yang user tambah disimpan ke localStorage per chain — tidak hilang
  saat reload atau ganti network
  2. previewToken(): Fungsi baru untuk validasi + fetch info token sebelum dikonfirmasi user
  3. tokens via useMemo: Computed dari defaults + custom, tidak ada duplikat

  ---
  Components

  src/components/TokenList.jsx — Alur tambah token sekarang 2 langkah:
  1. User input address → klik "Cari" → app fetch info token dari on-chain
  2. Muncul preview card (nama, simbol, decimals) → user klik "+ Tambah" untuk konfirmasi

  ---
  App.jsx

  Hapus hardcoded [1, 137, 56] dan {1: 'Ethereum', ...} — sekarang pakai SUPPORTED_CHAIN_IDS dan
  getChainConfig() dari config. Tambah chain baru di chains.js → langsung muncul di tombol
  unsupported network tanpa ubah App.jsx.

  ---
  Utils & CSS

  - src/utils/formatters.js: Tambah getTokenColor(address) — warna deterministik berdasarkan
  contract address, token custom tidak lagi abu semua
  - src/index.css: Style untuk .token-preview card dengan animasi fade-in

✻ Baked for 5m 15s

※ recap: Upgraded the Web3 wallet with scalable patterns: added Arbitrum and Optimism chains, more
  default tokens per chain, localStorage persistence for custom tokens, and a two-step token
  preview-then-confirm add flow. Build is clean, ready to run with npm run dev. (disable recaps in
  /config)