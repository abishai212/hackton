/**
 * Blockchain Configuration
 * Constants and settings for the voting system
 */

// ============================================
// Network Configuration
// ============================================

export const BLOCKCHAIN_NETWORKS = {
  SEPOLIA: {
    chainId: 11155111,
    name: 'Sepolia Testnet',
    rpcUrl: 'https://sepolia.infura.io/v3/YOUR_INFURA_KEY',
    blockExplorerUrl: 'https://sepolia.etherscan.io',
  },
  MAINNET: {
    chainId: 1,
    name: 'Ethereum Mainnet',
    rpcUrl: 'https://mainnet.infura.io/v3/YOUR_INFURA_KEY',
    blockExplorerUrl: 'https://etherscan.io',
  },
  POLYGON: {
    chainId: 137,
    name: 'Polygon',
    rpcUrl: 'https://polygon-rpc.com/',
    blockExplorerUrl: 'https://polygonscan.com',
  },
}

export const ACTIVE_NETWORK = BLOCKCHAIN_NETWORKS.SEPOLIA

// ============================================
// Smart Contract Configuration
// ============================================

export const VOTING_CONTRACT_CONFIG = {
  // Contract address (update after deployment)
  address: '0x742d35Cc6634C0532925a3b844Bc24E7e0C433450',
  
  // Contract ABI for vote function
  // In production, import from compiled contract
  abi: [
    {
      name: 'castVote',
      type: 'function',
      inputs: [{ name: 'candidateId', type: 'uint256' }],
      outputs: [],
    },
    {
      name: 'getVoteCount',
      type: 'function',
      inputs: [{ name: 'candidateId', type: 'uint256' }],
      outputs: [{ name: 'voteCount', type: 'uint256' }],
    },
    {
      name: 'getResults',
      type: 'function',
      inputs: [],
      outputs: [
        { name: 'candidates', type: 'uint256[]' },
        { name: 'votes', type: 'uint256[]' },
      ],
    },
    {
      name: 'hasVoted',
      type: 'function',
      inputs: [{ name: 'voter', type: 'address' }],
      outputs: [{ name: 'voted', type: 'bool' }],
    },
  ],
}

// ============================================
// Voter Verification Configuration
// ============================================

export const VOTER_VERIFICATION_CONFIG = {
  // Verification contract address
  contractAddress: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
  
  // Voter ID validation regex
  voterIdRegex: /^\d{10}$/, // 10-digit voter ID
  
  // Maximum verification attempts before lockout
  maxVerificationAttempts: 3,
  
  // Lockout duration in minutes
  lockoutDuration: 30,
  
  // Verification timeout in seconds
  verificationTimeout: 60,
}

// ============================================
// Transaction Configuration
// ============================================

export const TRANSACTION_CONFIG = {
  // Gas limit for voting transaction (estimate)
  gasLimitVote: '100000',
  
  // Gas price multiplier (1 = standard, 1.5 = fast, 2 = instant)
  gasPriceMultiplier: 1.2,
  
  // Maximum transaction confirmation time in seconds
  confirmationTimeout: 300,
  
  // Number of block confirmations required
  requiredConfirmations: 1,
  
  // Transaction pooling refresh interval (ms)
  transactionPoolRefresh: 5000,
}

// ============================================
// UI Configuration
// ============================================

export const UI_CONFIG = {
  // Show debug logs in development
  debugMode: process.env.NODE_ENV === 'development',
  
  // Transaction confirmation messages
  messages: {
    connecting: 'Connecting to wallet...',
    verifying: 'Verifying your identity...',
    submitting: 'Submitting your vote to blockchain...',
    confirming: 'Confirming transaction...',
    success: 'Vote submitted successfully!',
    error: 'An error occurred. Please try again.',
  },
  
  // UI timeouts
  timeouts: {
    transactionPending: 30000, // 30 seconds
    showNotification: 5000, // 5 seconds
    redirectDelay: 2000, // 2 seconds
  },
}

// ============================================
// Election Configuration
// ============================================

export const ELECTION_CONFIG = {
  // Election title
  title: '2024 Presidential Election',
  
  // Election start and end times (Unix timestamps)
  startTime: Math.floor(Date.now() / 1000),
  endTime: Math.floor(Date.now() / 1000) + 86400 * 365, // 1 year
  
  // Enable/disable voting
  votingEnabled: true,
  
  // Show results in real-time
  showLiveResults: true,
  
  // Require wallet connection
  requireWallet: true,
  
  // Enable blockchain verification on frontend
  verifyBlockchain: true,
}

// ============================================
// Candidate Configuration
// ============================================

export const CANDIDATES = [
  {
    id: '1',
    name: 'Sarah Johnson',
    party: 'Democratic Party',
    address: '0x1111111111111111111111111111111111111111',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    id: '2',
    name: 'Michael Chen',
    party: 'Progressive Alliance',
    address: '0x2222222222222222222222222222222222222222',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: '3',
    name: 'Emma Williams',
    party: 'Community First',
    address: '0x3333333333333333333333333333333333333333',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
  {
    id: '4',
    name: 'James Rodriguez',
    party: 'United Future',
    address: '0x4444444444444444444444444444444444444444',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
]

// ============================================
// API Configuration
// ============================================

export const API_CONFIG = {
  // Base URL for backend API (if needed)
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
  
  // Endpoints
  endpoints: {
    verifyVoter: '/verify-voter',
    submitVote: '/submit-vote',
    getResults: '/results',
    getTransactionStatus: '/transaction-status',
  },
  
  // Request timeout in milliseconds
  timeout: 30000,
  
  // Enable CORS
  cors: true,
}

// ============================================
// Environment Variables
// ============================================

export const ENV_VARS = {
  // Infura API Key
  INFURA_KEY: process.env.NEXT_PUBLIC_INFURA_KEY || 'YOUR_INFURA_KEY',
  
  // Contract owner address
  CONTRACT_OWNER: process.env.NEXT_PUBLIC_CONTRACT_OWNER || '0x0000000000000000000000000000000000000000',
  
  // Enable testnet mode
  TESTNET_MODE: process.env.NEXT_PUBLIC_TESTNET_MODE === 'true',
}

// ============================================
// Helper Functions
// ============================================

/**
 * Get current network configuration
 */
export function getNetworkConfig() {
  return ACTIVE_NETWORK
}

/**
 * Get candidate by ID
 */
export function getCandidateById(candidateId: string) {
  return CANDIDATES.find(candidate => candidate.id === candidateId)
}

/**
 * Get all candidates
 */
export function getAllCandidates() {
  return CANDIDATES
}

/**
 * Check if voting is currently enabled
 */
export function isVotingEnabled(): boolean {
  const now = Math.floor(Date.now() / 1000)
  return (
    ELECTION_CONFIG.votingEnabled &&
    now >= ELECTION_CONFIG.startTime &&
    now <= ELECTION_CONFIG.endTime
  )
}
