export type BountyCategory =
  | "Smart Contract"
  | "Frontend"
  | "Backend"
  | "Design"
  | "Research"
  | "Content"
  | "Marketing"
  | "Security"
  | "DevOps"
  | "Mobile";

export const CATEGORIES: BountyCategory[] = [
  "Smart Contract", "Frontend", "Backend", "Design", "Research",
  "Content", "Marketing", "Security", "DevOps", "Mobile",
];

export type BountyStatus = "open" | "in_progress" | "review" | "completed" | "disputed";
export type ApplicationStatus = "pending" | "accepted" | "rejected" | "withdrawn";
export type EscrowStatus = "locked" | "released" | "disputed" | "refunded";

export interface Attestation {
  id: string;
  protocol: string;
  protocolLogo: string;
  role: string;
  duration: string;
  completedAt: string;
  reward: string;
  attestedBy: string;
  txHash: string;
  skills: string[];
}

export interface FreelancerProfile {
  fid: number;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  skills: string[];
  hourlyRate?: string;
  completedBounties: number;
  totalEarned: string;
  reputationScore: number;
  attestations: Attestation[];
  joinedAt: string;
  followers: number;
  following: number;
  walletAddress: string;
  channels: string[];
  isVerified: boolean;
  responseRate: number;
  avgDeliveryDays: number;
  availability?: "available" | "busy" | "open_to_offers";
}

export interface DisputeCase {
  id: string;
  bountyId: string;
  bountyTitle: string;
  employer: string;
  amount: number;
  reason: string;
  evidence: string;
  status: "pending" | "under_review" | "resolved_freelancer" | "resolved_employer";
  filedAt: string;
  resolvedAt?: string;
  arbitratorNotes?: string;
}

export interface Application {
  id: string;
  bountyId: string;
  applicant: FreelancerProfile;
  coverNote: string;
  proposedTimeline: string;
  proposedBudget: string;
  status: ApplicationStatus;
  appliedAt: string;
  castHash?: string;
}

export interface Escrow {
  id: string;
  bountyId: string;
  amount: number;
  status: EscrowStatus;
  depositor: string;
  recipient?: string;
  createdAt: string;
  releasedAt?: string;
  txHash: string;
  contractAddress: string;
  milestones?: EscrowMilestone[];
}

export interface EscrowMilestone {
  id: string;
  description: string;
  amount: number;
  status: "pending" | "completed" | "disputed";
  dueDate: string;
}

export interface Bounty {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: BountyCategory;
  skills: string[];
  budget: number;
  budgetType: "fixed" | "hourly" | "milestone";
  status: BountyStatus;
  employer: FreelancerProfile;
  assignee?: FreelancerProfile;
  applications: Application[];
  escrow: Escrow;
  deadline: string;
  postedAt: string;
  channel: string;
  frameUrl?: string;
  milestones?: string[];
  deliverables: string[];
  experienceLevel: "any" | "junior" | "mid" | "senior";
  isRemote: boolean;
  applicantCount: number;
  viewCount: number;
  castHash: string;
}

export interface ActivityEvent {
  id: string;
  type: "bounty_posted" | "application_submitted" | "work_started" | "escrow_funded" | "work_delivered" | "escrow_released" | "attestation_issued" | "dispute_opened";
  actor: Pick<FreelancerProfile, "fid" | "username" | "displayName" | "avatar">;
  target?: string;
  amount?: string;
  timestamp: string;
  castHash?: string;
}

export interface ChatMessage {
  id: string;
  sender: "employer" | "freelancer" | "system";
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isRead: boolean;
  attachment?: string;
}

export interface ChatThread {
  id: string;
  bountyId: string;
  bountyTitle: string;
  employer: FreelancerProfile;
  freelancer: FreelancerProfile;
  status: "open" | "active" | "waiting_review" | "closed";
  unreadCount: number;
  updatedAt: string;
  escrowAmount: number;
  milestone: string;
  messages: ChatMessage[];
}

// ── Freelancers ──

export const FREELANCERS: FreelancerProfile[] = [
  {
    fid: 3621,
    username: "vitalik.eth",
    displayName: "Alex Chen",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=alexchen&backgroundColor=7c3aed",
    bio: "Full-stack protocol engineer. Built 4 DeFi protocols from scratch. Solidity expert. Previously Uniswap Labs.",
    skills: ["Solidity", "EVM", "DeFi", "TypeScript", "React", "Foundry", "Hardhat"],
    hourlyRate: "$180",
    completedBounties: 38,
    totalEarned: "142,500 USDC",
    reputationScore: 96,
    attestations: [
      { id: "att1", protocol: "Uniswap", protocolLogo: "🦄", role: "Protocol Engineer", duration: "6 months", completedAt: "2024-08-15", reward: "25,000 USDC", attestedBy: "Uniswap DAO", txHash: "0xabc...def1", skills: ["Solidity", "DeFi", "EVM"] },
      { id: "att2", protocol: "Optimism", protocolLogo: "🔴", role: "Smart Contract Auditor", duration: "2 months", completedAt: "2024-10-01", reward: "18,000 USDC", attestedBy: "Optimism Foundation", txHash: "0xabc...def2", skills: ["Security", "Solidity", "Auditing"] },
      { id: "att3", protocol: "Base", protocolLogo: "🔵", role: "Bridge Integration Lead", duration: "3 months", completedAt: "2024-12-01", reward: "22,000 USDC", attestedBy: "Base Team", txHash: "0xabc...def3", skills: ["Solidity", "L2", "Bridging"] },
    ],
    joinedAt: "2023-09-01",
    followers: 12400,
    following: 841,
    walletAddress: "0x3a2b1c4d5e6f7a8b9c0d1e2f",
    channels: ["/dev", "/ethereum", "/defi"],
    isVerified: true,
    responseRate: 98,
    avgDeliveryDays: 12,
    availability: "open_to_offers",
  },
  {
    fid: 8921,
    username: "jayden.eth",
    displayName: "Jayden Park",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=jaydenpark&backgroundColor=9333ea",
    bio: "Frontend wizard specializing in Web3 UIs. Loves framer-motion and on-chain data visualization. 5+ years React.",
    skills: ["React", "TypeScript", "Tailwind", "Framer Motion", "wagmi", "viem", "Web3 UI"],
    hourlyRate: "$120",
    completedBounties: 24,
    totalEarned: "68,200 USDC",
    reputationScore: 88,
    attestations: [
      { id: "att4", protocol: "Nouns DAO", protocolLogo: "⌐◨-◨", role: "Frontend Developer", duration: "4 months", completedAt: "2024-07-20", reward: "15,000 USDC", attestedBy: "Nouns DAO", txHash: "0xdef...abc1", skills: ["React", "TypeScript", "Web3 UI"] },
      { id: "att5", protocol: "Compound", protocolLogo: "🏛️", role: "UI Redesign Lead", duration: "6 weeks", completedAt: "2024-11-05", reward: "8,500 USDC", attestedBy: "Compound Finance", txHash: "0xdef...abc2", skills: ["React", "Design Systems", "DeFi"] },
    ],
    joinedAt: "2023-11-15",
    followers: 4800,
    following: 320,
    walletAddress: "0x8b9c0d1e2f3a4b5c6d7e",
    channels: ["/dev", "/design", "/farcaster"],
    isVerified: true,
    responseRate: 94,
    avgDeliveryDays: 8,
    availability: "available",
  },
  {
    fid: 15520,
    username: "0xsecurity",
    displayName: "Maya Okonkwo",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=mayaokonkwo&backgroundColor=6d28d9",
    bio: "Smart contract security researcher. 12 critical vulnerabilities found in DeFi protocols. Former Trail of Bits.",
    skills: ["Security Auditing", "Solidity", "Vyper", "Formal Verification", "Fuzzing", "Slither", "Echidna"],
    hourlyRate: "$250",
    completedBounties: 19,
    totalEarned: "210,000 USDC",
    reputationScore: 97,
    attestations: [
      { id: "att6", protocol: "Aave", protocolLogo: "👻", role: "Security Auditor", duration: "3 months", completedAt: "2024-09-30", reward: "45,000 USDC", attestedBy: "Aave Grants DAO", txHash: "0xsec...abc1", skills: ["Security", "Solidity", "Formal Verification"] },
      { id: "att7", protocol: "MakerDAO", protocolLogo: "🔷", role: "Protocol Reviewer", duration: "2 months", completedAt: "2024-11-15", reward: "38,000 USDC", attestedBy: "MakerDAO", txHash: "0xsec...abc2", skills: ["Security", "DeFi", "Risk Analysis"] },
    ],
    joinedAt: "2023-07-01",
    followers: 8900,
    following: 210,
    walletAddress: "0x5c6d7e8f9a0b1c2d3e4f",
    channels: ["/security", "/ethereum", "/dev"],
    isVerified: true,
    responseRate: 91,
    avgDeliveryDays: 21,
    availability: "busy",
  },
  {
    fid: 4477,
    username: "designdao",
    displayName: "Priya Sharma",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=priyasharma&backgroundColor=a855f7",
    bio: "Product designer for Web3. Protocol UX, token design, brand identity. Clients include 8 top-10 DeFi protocols.",
    skills: ["Figma", "Brand Design", "UX Research", "Motion Design", "Token Branding", "Design Systems"],
    hourlyRate: "$95",
    completedBounties: 31,
    totalEarned: "54,800 USDC",
    reputationScore: 91,
    attestations: [
      { id: "att8", protocol: "Lens Protocol", protocolLogo: "🌿", role: "Brand & UX Lead", duration: "5 months", completedAt: "2024-08-01", reward: "20,000 USDC", attestedBy: "Lens Protocol", txHash: "0xdes...abc1", skills: ["Brand Design", "UX", "Figma"] },
    ],
    joinedAt: "2023-10-20",
    followers: 3200,
    following: 180,
    walletAddress: "0x2d3e4f5a6b7c8d9e0f1a",
    channels: ["/design", "/art", "/farcaster"],
    isVerified: false,
    responseRate: 97,
    avgDeliveryDays: 6,
    availability: "available",
  },
  {
    fid: 22801,
    username: "cryptoresearch",
    displayName: "Dr. Sam Wei",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=samwei&backgroundColor=7c3aed",
    bio: "Blockchain researcher and technical writer. Published 40+ deep-dives. Former a16z crypto research.",
    skills: ["Technical Writing", "Research", "Tokenomics", "Protocol Analysis", "Governance"],
    hourlyRate: "$110",
    completedBounties: 27,
    totalEarned: "41,300 USDC",
    reputationScore: 84,
    attestations: [
      { id: "att9", protocol: "Arbitrum", protocolLogo: "🟦", role: "Research Contributor", duration: "4 months", completedAt: "2024-10-20", reward: "12,000 USDC", attestedBy: "Arbitrum Foundation", txHash: "0xres...abc1", skills: ["Research", "Technical Writing", "L2"] },
    ],
    joinedAt: "2024-01-10",
    followers: 6100,
    following: 445,
    walletAddress: "0x1f2a3b4c5d6e7f8a9b0c",
    channels: ["/research", "/ethereum", "/writing"],
    isVerified: true,
    responseRate: 89,
    avgDeliveryDays: 14,
    availability: "open_to_offers",
  },
  {
    fid: 9012,
    username: "mobileweb3",
    displayName: "Kai Torres",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=kaitorres&backgroundColor=8b5cf6",
    bio: "React Native & iOS developer. Built Farcaster clients and on-chain mobile apps. wagmi hooks maestro.",
    skills: ["React Native", "iOS", "Android", "TypeScript", "wagmi", "Expo", "Mobile UX"],
    hourlyRate: "$140",
    completedBounties: 16,
    totalEarned: "38,900 USDC",
    reputationScore: 79,
    attestations: [
      { id: "att10", protocol: "Farcaster", protocolLogo: "🟣", role: "Mobile Client Dev", duration: "3 months", completedAt: "2024-09-15", reward: "14,000 USDC", attestedBy: "Merkle Manufactory", txHash: "0xmob...abc1", skills: ["React Native", "Farcaster", "Mobile"] },
    ],
    joinedAt: "2024-02-28",
    followers: 1800,
    following: 290,
    walletAddress: "0x4e5f6a7b8c9d0e1f2a3b",
    channels: ["/mobile", "/dev", "/farcaster"],
    isVerified: false,
    responseRate: 85,
    avgDeliveryDays: 11,
    availability: "available",
  },
];

export const EMPLOYERS: FreelancerProfile[] = [
  {
    fid: 5501,
    username: "defiprotocol",
    displayName: "Nexus Finance",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=nexusfinance&backgroundColor=4c1d95",
    bio: "Building the next-gen decentralized lending protocol on Base.",
    skills: [],
    completedBounties: 0,
    totalEarned: "0 USDC",
    reputationScore: 72,
    attestations: [],
    joinedAt: "2024-06-01",
    followers: 5400,
    following: 120,
    walletAddress: "0x9a0b1c2d3e4f5a6b7c8d",
    channels: ["/defi", "/base"],
    isVerified: true,
    responseRate: 100,
    avgDeliveryDays: 0,
  },
  {
    fid: 7730,
    username: "daoops",
    displayName: "Frontier DAO",
    avatar: "https://api.dicebear.com/9.x/identicon/svg?seed=frontierdao&backgroundColor=5b21b6",
    bio: "Community-governed protocol focused on on-chain governance tooling.",
    skills: [],
    completedBounties: 0,
    totalEarned: "0 USDC",
    reputationScore: 65,
    attestations: [],
    joinedAt: "2024-03-15",
    followers: 2900,
    following: 88,
    walletAddress: "0xe0f1a2b3c4d5e6f7a8b9",
    channels: ["/governance", "/dao"],
    isVerified: true,
    responseRate: 96,
    avgDeliveryDays: 0,
  },
];

const mkEscrow = (id: string, amount: number, status: EscrowStatus): Escrow => ({
  id,
  bountyId: id,
  amount,
  status,
  depositor: "0x9a0b1c2d3e4f5a6b7c8d",
  contractAddress: "0xCastWork0000000000000000000000000000CW01",
  createdAt: "2024-12-10",
  txHash: `0x${id}abc...def`,
});

export const BOUNTIES: Bounty[] = [
  {
    id: "b001",
    title: "Solidity: Build ERC-4626 Vault with Custom Fee Logic",
    description: "We need a battle-tested ERC-4626 tokenised vault with dynamic fee collection, whitelist management, and emergency pause functionality for our new lending product.",
    longDescription: `We're building a new lending protocol on Base and need an ERC-4626 compliant vault with the following features:\n\n**Scope:**\n- ERC-4626 standard vault implementation\n- Dynamic fee configuration (deposit fee, withdrawal fee, management fee)\n- Role-based access control (admin, pauser, fee collector)\n- Whitelist / blacklist functionality for depositors\n- Emergency pause and unpause\n- Comprehensive NatSpec documentation\n- 100% test coverage using Foundry\n\n**Nice to have:**\n- Upgradeable (UUPS) version\n- Integration with Chainlink price feeds for NAV calculation\n\nThe contract will be deployed on Base mainnet after passing our internal security review.`,
    category: "Smart Contract",
    skills: ["Solidity", "ERC-4626", "Foundry", "DeFi", "EVM"],
    budget: 8500,
    budgetType: "fixed",
    status: "open",
    employer: EMPLOYERS[0],
    applications: [],
    escrow: mkEscrow("b001", 8500, "locked"),
    deadline: "2025-01-20",
    postedAt: "2024-12-15",
    channel: "/defi",
    deliverables: ["Audited Solidity contract", "Full Foundry test suite", "NatSpec docs", "Deployment script"],
    experienceLevel: "senior",
    isRemote: true,
    applicantCount: 7,
    viewCount: 312,
    castHash: "0xcast001",
    frameUrl: "https://castwork.app/frame/b001",
    milestones: ["Contract scaffold + tests (3,000 USDC)", "Fee logic + access control (3,000 USDC)", "Audit fixes + deployment (2,500 USDC)"],
  },
  {
    id: "b002",
    title: "React Dashboard for On-Chain Analytics — Token Holders, Flows & Governance",
    description: "Build a beautiful, responsive analytics dashboard pulling from our subgraph. Real-time token holder breakdown, fund flows, proposal timelines.",
    longDescription: `We want a polished analytics dashboard for our governance token. Think Dune but with our branding and focused only on our protocol.\n\n**Pages:**\n1. Overview — TVL, holders, 24h volume, protocol revenue\n2. Token Holders — Top 100 holders, whale movements, holder distribution chart\n3. Fund Flows — In/out flows with time selector, sankey diagram\n4. Governance — Active proposals, vote history, participation rate\n\n**Technical stack:**\n- React + TypeScript + Tailwind\n- The Graph subgraph (we'll provide the endpoint + schema)\n- Recharts or d3.js for visualizations\n- Responsive, mobile-first\n- Dark mode only\n\nDesign mockups will be provided. You're expected to implement pixel-perfect.`,
    category: "Frontend",
    skills: ["React", "TypeScript", "The Graph", "Recharts", "Web3", "Tailwind"],
    budget: 5200,
    budgetType: "fixed",
    status: "in_progress",
    employer: EMPLOYERS[1],
    assignee: FREELANCERS[1],
    applications: [],
    escrow: mkEscrow("b002", 5200, "locked"),
    deadline: "2025-01-10",
    postedAt: "2024-12-08",
    channel: "/dev",
    deliverables: ["Deployed dashboard", "Source code", "Responsive implementation", "Documentation"],
    experienceLevel: "mid",
    isRemote: true,
    applicantCount: 14,
    viewCount: 580,
    castHash: "0xcast002",
  },
  {
    id: "b003",
    title: "Smart Contract Security Audit — Perpetuals Protocol (3 contracts)",
    description: "Comprehensive security audit of our 3-contract perpetuals system: PerpEngine.sol, LiquidationManager.sol, PriceOracle.sol. Total ~4,200 SLOC.",
    longDescription: `We're launching a perpetuals trading protocol on Arbitrum and need a thorough security review before our $10M raise.\n\n**Contracts in scope:**\n- PerpEngine.sol (~2,100 SLOC) — Core position management, margin, P&L\n- LiquidationManager.sol (~850 SLOC) — Liquidation logic, keeper incentives\n- PriceOracle.sol (~450 SLOC) — Chainlink integration, TWAP fallback\n\n**Expected deliverables:**\n- Detailed findings report (critical, high, medium, low, informational)\n- Executive summary\n- Recommendations and remediation guidance\n- Re-audit of fixes (included in budget)\n\n**Timeline:** 3 weeks for initial report, 1 week for re-audit\n\nPrevious audit reports available for reference.`,
    category: "Security",
    skills: ["Security Auditing", "Solidity", "Formal Verification", "Perpetuals", "DeFi"],
    budget: 35000,
    budgetType: "fixed",
    status: "open",
    employer: EMPLOYERS[0],
    applications: [],
    escrow: mkEscrow("b003", 35000, "locked"),
    deadline: "2025-01-28",
    postedAt: "2024-12-14",
    channel: "/security",
    deliverables: ["Full audit report", "Executive summary", "Fix verification", "Remediation guidance"],
    experienceLevel: "senior",
    isRemote: true,
    applicantCount: 4,
    viewCount: 891,
    castHash: "0xcast003",
    milestones: ["Initial report (25,000 USDC)", "Re-audit (10,000 USDC)"],
  },
  {
    id: "b004",
    title: "Protocol Brand Identity — Logo, Design System & Landing Page",
    description: "Full brand identity for a new DAO governance tooling product. Name is 'Agora'. Needs logo, color palette, typography system, and a marketing landing page.",
    longDescription: `We're building Agora — a new on-chain governance platform for DAOs — and we need a complete visual identity.\n\n**Deliverables:**\n1. **Logo** — Primary + mark + dark/light variants, SVG + PNG\n2. **Design System** — Color palette, typography scale, spacing, component tokens in Figma\n3. **Landing Page Design** — Figma mockup, desktop + mobile (hero, features, how-it-works, CTA)\n4. **Social Assets** — Twitter/X banner, Warpcast banner, OG image template\n\n**Brand Vibe:**\nProfessional but approachable, governance-focused, serious but not boring. Think Linear meets MakerDAO.\n\n**Format:**\n- Figma file with all components\n- Exported assets\n- Short brand guide PDF`,
    category: "Design",
    skills: ["Figma", "Brand Design", "Logo Design", "Typography", "Motion Design"],
    budget: 4800,
    budgetType: "fixed",
    status: "open",
    employer: EMPLOYERS[1],
    applications: [],
    escrow: mkEscrow("b004", 4800, "locked"),
    deadline: "2025-01-15",
    postedAt: "2024-12-16",
    channel: "/design",
    deliverables: ["Logo files (SVG/PNG)", "Figma design system", "Landing page mockup", "Social assets"],
    experienceLevel: "mid",
    isRemote: true,
    applicantCount: 11,
    viewCount: 445,
    castHash: "0xcast004",
  },
  {
    id: "b005",
    title: "Technical Deep-Dive: Restaking Ecosystem (EigenLayer, Symbiotic, Karak)",
    description: "Research report and educational thread series comparing the three major restaking protocols. Target audience: sophisticated DeFi users and protocol builders.",
    longDescription: `We want a comprehensive research report on the restaking ecosystem for our newsletter (8,000 subscribers, mostly protocol teams and VCs).\n\n**Scope:**\n- Architecture comparison: EigenLayer vs Symbiotic vs Karak\n- Risk analysis: slashing conditions, operator risks, correlation risks\n- Tokenomics deep-dive for each protocol\n- Data: TVL, operator count, AVS/SOS/vault count\n- Opinion piece: which wins long-term and why\n\n**Format:**\n1. Long-form research report (3,000-5,000 words)\n2. 5-part Warpcast thread version (publishable directly)\n3. 3 data visualization charts (PNG, we'll design)\n\n**Quality bar:** a16z crypto research level. Every claim cited.`,
    category: "Research",
    skills: ["Research", "Technical Writing", "DeFi", "Tokenomics", "Restaking"],
    budget: 2800,
    budgetType: "fixed",
    status: "completed",
    employer: EMPLOYERS[0],
    assignee: FREELANCERS[4],
    applications: [],
    escrow: mkEscrow("b005", 2800, "released"),
    deadline: "2024-12-20",
    postedAt: "2024-12-01",
    channel: "/research",
    deliverables: ["Long-form report (3-5k words)", "Warpcast thread version", "Data charts"],
    experienceLevel: "senior",
    isRemote: true,
    applicantCount: 9,
    viewCount: 723,
    castHash: "0xcast005",
  },
  {
    id: "b006",
    title: "Farcaster Mini App: DAO Voting Widget with Frame Actions",
    description: "Build a Farcaster Frame / Mini App that lets DAO members vote on-chain directly from their feed. Snapshot & on-chain governance support.",
    longDescription: `We want to make governance accessible directly within Farcaster.\n\n**Feature requirements:**\n- Farcaster Frame v2 / Mini App implementation\n- Display active proposals from Snapshot API + on-chain Governor\n- One-tap vote (For / Against / Abstain) with wallet signature\n- Show real-time results with vote breakdown\n- Push notification when new proposal is live (channel cast)\n- Gasless voting via EIP-712 signature (Snapshot) + gas-sponsored for on-chain\n\n**Tech:**\n- Farcaster Frames v2 spec\n- Snapshot.js SDK\n- wagmi + viem\n- Vercel deployment\n\n**Deliverables:**\n- Working mini app\n- Source code\n- Deployment setup guide`,
    category: "Frontend",
    skills: ["Farcaster Frames", "React", "Snapshot", "Governance", "wagmi"],
    budget: 6500,
    budgetType: "fixed",
    status: "open",
    employer: EMPLOYERS[1],
    applications: [],
    escrow: mkEscrow("b006", 6500, "locked"),
    deadline: "2025-01-25",
    postedAt: "2024-12-17",
    channel: "/farcaster",
    deliverables: ["Working Farcaster Frame", "Source code", "Deployment guide"],
    experienceLevel: "senior",
    isRemote: true,
    applicantCount: 5,
    viewCount: 388,
    castHash: "0xcast006",
    frameUrl: "https://castwork.app/frame/b006",
  },
  {
    id: "b007",
    title: "Backend: Indexer Service for Multi-Chain Event Tracking",
    description: "Build a robust indexer using Ponder or Envio to track protocol events across Ethereum, Base, Optimism, and Arbitrum with a REST API layer.",
    longDescription: `We need to track events from our deployed contracts across 4 chains and serve them via API.\n\n**Chains:** Ethereum mainnet, Base, Optimism, Arbitrum\n**Events:** Deposit, Withdraw, Liquidation, PositionOpened, PositionClosed, FeeCollected\n\n**Stack requirements:**\n- Ponder.sh or Envio for indexing\n- PostgreSQL for storage\n- REST API (Express or Fastify) with pagination, filtering, sorting\n- WebSocket endpoint for real-time updates\n- Docker deployment\n\n**API endpoints needed:**\n- GET /events (with chain, type, address filters)\n- GET /positions/:address\n- GET /stats (TVL, volume, unique users)\n- WS /subscribe/:address (real-time events)\n\n**Expected:** Handles 1M+ events, sub-100ms p99 response time.`,
    category: "Backend",
    skills: ["Node.js", "TypeScript", "Ponder", "PostgreSQL", "API Design"],
    budget: 7200,
    budgetType: "fixed",
    status: "open",
    employer: EMPLOYERS[0],
    applications: [],
    escrow: mkEscrow("b007", 7200, "locked"),
    deadline: "2025-01-30",
    postedAt: "2024-12-18",
    channel: "/dev",
    deliverables: ["Indexer service", "REST API", "WebSocket updates", "Deployment config"],
    experienceLevel: "senior",
    isRemote: true,
    applicantCount: 6,
    viewCount: 460,
    castHash: "0xcast007",
  },
  {
    id: "b008",
    title: "Mobile Wallet App — Farcaster Social + On-Chain Actions",
    description: "Design and build a mobile wallet experience with Farcaster social feed, token portfolio, and one-tap on-chain actions.",
    longDescription: `We're exploring a mobile-first Web3 wallet that feels social and fast.\n\n**Must-have:**\n- React Native / Expo app\n- Farcaster feed integration\n- Wallet connect + portfolio\n- Send / receive / swap flows\n- Push notifications for activity\n\n**Deliverables:**\n- UI implementation\n- Navigation flow\n- Mock data state management\n- Polished dark theme`,
    category: "Mobile",
    skills: ["React Native", "Expo", "Mobile UX", "TypeScript", "WalletConnect"],
    budget: 9600,
    budgetType: "milestone",
    status: "open",
    employer: EMPLOYERS[1],
    applications: [],
    escrow: mkEscrow("b008", 9600, "locked"),
    deadline: "2025-02-02",
    postedAt: "2024-12-19",
    channel: "/mobile",
    deliverables: ["Mobile app UI", "Navigation flow", "Mock data state", "Dark theme polish"],
    experienceLevel: "mid",
    isRemote: true,
    applicantCount: 3,
    viewCount: 220,
    castHash: "0xcast008",
  },
];

export const DISPUTES: DisputeCase[] = [
  {
    id: "d001",
    bountyId: "b002",
    bountyTitle: "React Dashboard for On-Chain Analytics — Token Holders, Flows & Governance",
    employer: "Frontier DAO",
    amount: 5200,
    reason: "Employer requested scope changes after milestone two and withheld release of final escrow tranche.",
    evidence: "Thread screenshots, milestone checklist, and commit history were attached to the dispute.",
    status: "under_review",
    filedAt: "2 days ago",
  },
  {
    id: "d002",
    bountyId: "b005",
    bountyTitle: "Technical Deep-Dive: Restaking Ecosystem (EigenLayer, Symbiotic, Karak)",
    employer: "Nexus Finance",
    amount: 2800,
    reason: "Freelancer delivered on time but employer requested an extra revision cycle outside original scope.",
    evidence: "Final report PDF, revision notes, and attestation links were submitted as evidence.",
    status: "resolved_freelancer",
    filedAt: "1 week ago",
    resolvedAt: "3 days ago",
    arbitratorNotes: "The original scope was completed and the revision request was out of scope. Funds released to freelancer.",
  },
];

export const ACTIVITY_EVENTS: ActivityEvent[] = [
  { id: "a01", type: "bounty_posted", actor: FREELANCERS[0], target: "ERC-4626 Vault bounty", amount: "8500", timestamp: "10m ago", castHash: "0xact001" },
  { id: "a02", type: "application_submitted", actor: FREELANCERS[1], target: "React Dashboard bounty", amount: "5200", timestamp: "24m ago", castHash: "0xact002" },
  { id: "a03", type: "escrow_funded", actor: EMPLOYERS[0], target: "Security Audit escrow", amount: "35000", timestamp: "52m ago", castHash: "0xact003" },
  { id: "a04", type: "attestation_issued", actor: FREELANCERS[4], target: "Restaking research attestation", amount: "2800", timestamp: "2h ago", castHash: "0xact004" },
  { id: "a05", type: "dispute_opened", actor: FREELANCERS[1], target: "React Dashboard bounty", amount: "5200", timestamp: "4h ago", castHash: "0xact005" },
  { id: "a06", type: "work_started", actor: FREELANCERS[3], target: "Brand Identity bounty", timestamp: "7h ago", castHash: "0xact006" },
  { id: "a07", type: "work_delivered", actor: FREELANCERS[4], target: "Restaking research bounty", timestamp: "12h ago", castHash: "0xact007" },
  { id: "a08", type: "escrow_released", actor: EMPLOYERS[1], target: "Restaking research bounty", amount: "2800", timestamp: "1d ago", castHash: "0xact008" },
];
