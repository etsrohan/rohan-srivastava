export const profile = {
  name: "Rohan Srivastava",
  title: "Lead Golang Developer",
  summary: "I build Go services and cloud workflows for products that need reliable APIs, integrations, and background processing.",
  linkedin: "https://linkedin.com/in/etsrohan",
  github: "https://github.com/etsrohan",
  medium: "https://medium.com/@jaadugar117",
  x: "https://x.com/etsrohan",
  youtube: "https://www.youtube.com/playlist?list=PLmQCur5NKVCUc-g12cvjGRyp-W11SdeLw",
  email: "etsrohan@gmail.com",
  phone: "+91 9810773119",
  resume: "/resume/rohan-srivastava-senior-golang-developer.pdf",
};

export const sections = [
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Certifications", "certifications"],
  ["Selected work", "work"],
  ["Writing", "writing"],
  ["Videos", "talks"],
  ["Contact", "contact"],
] as const;

export const experience = [
  {
    company: "Aubergine Solutions · Client: AlignMT AI",
    role: "Lead Golang Developer",
    period: "Nov 2025 – Present",
    summary: "Build Go services for a healthcare AI governance and assurance platform.",
    highlights: [
      "Design REST APIs and PostgreSQL schemas with Gin and GORM. Review code and mentor engineers on the team.",
      "Delivered Slack and Microsoft Teams integrations for OAuth, messaging, notifications, and webhooks.",
      "Built cross-department discussions and tasks with supporting files stored in Google Cloud Storage. Maintain GitHub Actions workflows for CI/CD.",
    ],
  },
  {
    company: "Kalp Digital Infra",
    role: "Fullstack Engineer",
    period: "Feb – Nov 2025",
    summary: "Led a five-person backend and blockchain team working on Kalp Studio and client products.",
    highlights: [
      "Built an API gateway that generates REST endpoints from smart contract ABIs, alongside services for token creation, NFTs, and multi-chain wallets.",
      "Worked on WION’s TMM backend for blockchain-based points, notifications, and USDT transfers.",
      "Presented at BUILD hackathons and hosted the BYOD and Behind the Studio video series.",
    ],
  },
  {
    company: "Mai Labs (formerly P2E Pro)",
    role: "Fullstack Engineer",
    period: "Dec 2022 – Jan 2025",
    summary: "Led a five-person team building notification, marketplace, and digital rights systems.",
    highlights: [
      "Built an event-driven notification service with RabbitMQ, MongoDB, Socket.IO, Twilio, and AWS SES.",
      "Migrated Niftiq marketplace contracts from Solidity to Go chaincode on Kalptantra.",
      "Developed Go chaincode and application services for MyIPR, which issues digital ownership certificates.",
    ],
  },
  {
    company: "GradientFi",
    role: "Blockchain Software Engineer (contract)",
    period: "Apr – Dec 2022",
    summary: "Led blockchain work on matching, liquidity, and on-chain stablecoin settlement.",
    highlights: [
      "Built the peer-to-peer Matcher Protocol and liquidity pool contracts for stablecoins on Polygon and BNB Chain.",
      "Integrated Slither and Mythril into the contract security review workflow.",
    ],
  },
  {
    company: "NonceBlox",
    role: "Blockchain Engineer",
    period: "Apr – Aug 2022",
    summary: "Built smart contracts and frontend integrations for gaming and collectibles.",
    highlights: [
      "Developed Polygon and Ethereum contracts for Arcade Network, Chumbi Valley, and Apex Athletes.",
      "Implemented Chumbi Valley’s ERC-1155 to ERC-721 lifecycle and integrated it into the React frontend.",
    ],
  },
  {
    company: "NexG Exuberant Solutions",
    role: "Blockchain Engineer",
    period: "Aug 2021 – Apr 2022",
    summary: "Developed Python services and blockchain prototypes for access control and connected devices.",
    highlights: [
      "Built attribute-based access control on the Ethereum testnet, an EV charging integration, and a token wallet using Python, FastAPI, and Django.",
    ],
  },
];

export const skillGroups = [
  { name: "Backend", stack: "Go (Golang), Gin, GORM, Python, FastAPI, Django, TypeScript, Node.js, NestJS, REST APIs, OAuth" },
  { name: "Data & messaging", stack: "PostgreSQL, MongoDB, Redis, RabbitMQ, Pub/Sub, Socket.IO" },
  { name: "Cloud & delivery", stack: "Google Cloud Run, Cloud Storage, Secret Manager, AWS S3 & SES, Docker, GitHub Actions" },
  { name: "Blockchain & web", stack: "Hyperledger Fabric, Go chaincode, Solidity, Hardhat, Brownie, React, Next.js" },
];

export const certifications = [
  {
    title: "10X Engineer Certification",
    category: "Engineering",
    action: "View certificate",
    href: "https://drive.google.com/file/d/1Nx4_xc9NmZ-INB60_TOOdvEk_POsV6um/view?usp=sharing",
    preview: "/images/certifications/10x-engineer.webp",
    previewAlt: "Aubergine’s 10X Engineer certificate artwork.",
  },
  {
    title: "IELTS General Training - 8.5",
    category: "English proficiency",
    action: "View test report",
    href: "https://drive.google.com/file/d/13nxdODLSYgxHf5DAqyV1GUce_V_7OBic/view?usp=sharing",
    preview: "/images/certifications/ielts.webp",
    previewAlt: "IELTS General Training test report header, cropped to omit personal information.",
  },
  {
    title: "Verified International Academic Qualifications",
    category: "Academic credentials",
    action: "View Credly badge",
    href: "https://www.credly.com/badges/7206e524-c750-4253-b59c-818f14477e8f/linked_in_profile",
    preview: "/images/certifications/wes.webp",
    previewAlt: "World Education Services’ green International Academic Qualifications badge.",
  },
];

export const work = [
  {
    image: "governance-gold",
    imageAlt: "Gold medical cross mounted on rough black basalt.",
    title: "Healthcare AI governance workflows",
    organization: "Aubergine Solutions · AlignMT AI",
    description: "Built Go services for cross-department discussions and tasks, including Google Cloud Storage uploads so teams could attach supporting documents to the work they were reviewing.",
    stack: "Go · PostgreSQL · Google Cloud Storage",
  },
  {
    image: "api-gateway-gold",
    imageAlt: "Black stone gateway connecting rough gold pavers to a smooth gold road.",
    title: "Smart contract API gateway",
    organization: "Kalp Studio",
    description: "Turned smart contract ABIs into REST endpoints so developers could integrate contracts without writing a new API for each one.",
    stack: "REST APIs · Smart contract ABIs · Microservices",
  },
  {
    image: "notifications-gold",
    imageAlt: "Gold bell above a black pedestal with concentric gold ripples.",
    title: "Event-driven notification engine",
    organization: "Mai Labs",
    description: "Built one service for event-driven alerts over sockets, SMS, and email, with API key management and configurable delivery rules.",
    stack: "Node.js · RabbitMQ · Socket.IO · AWS SES · Twilio",
  },
  {
    image: "metafinity-toys-gold",
    imageAlt: "Gold toy rocket, race car, and steam locomotive on a black table.",
    title: "Metafinity Games",
    organization: "Independent project",
    description: "Co-created nine Unity games released on Google Play and built the Next.js site that brings the game portfolio together.",
    stack: "Unity · Next.js · React Three Fiber · Firebase",
    href: "https://metafinity.space/",
  },
];

const kalpStudio = "https://medium.com/kalpstudio/";
export const articles = [
  {
    year: "2025",
    title: "Kalp DLT Airdrop Fails? Understanding Chaincode State Isolation and Batch Transfers",
    description: "Why a token airdrop failed on Hyperledger Fabric, and how a batch transfer function and recipient consolidation fixed it.",
    href: `${kalpStudio}kalp-dlt-airdrop-fails-understanding-chaincode-state-isolation-and-batch-transfers-a59c23a46ec7`,
  },
  {
    year: "2024",
    title: "Upgrading Smart Contracts: A Guide to Proxy Contracts and Solidity Patterns",
    description: "How to upgrade smart contract logic without replacing its address or stored state.",
    href: `${kalpStudio}upgrading-smart-contracts-a-guide-to-proxy-contracts-and-solidity-patterns-3124543dbd95`,
  },
  {
    year: "2024",
    title: "Mastering Solidity Events: Building Blockchain Event Listeners for Real-time Notifications",
    description: "How to turn Ethereum contract events into application notifications with Web3.js and ethers.js.",
    href: `${kalpStudio}mastering-solidity-events-building-blockchain-event-listeners-for-real-time-notifications-accc95619f35`,
  },
  {
    year: "2024",
    title: "Solidity Smart Contracts and Gas Efficiency: How to Optimize Function Calls",
    description: "Practical ways to reduce gas costs by adjusting storage writes, data locations, and batching.",
    href: `${kalpStudio}solidity-smart-contracts-and-gas-efficiency-how-to-optimize-function-calls-678a4bdec956`,
  },
  {
    year: "2024",
    title: "How Oracles Connect Smart Contracts to Real-World Data",
    description: "How blockchain applications use oracles and price feeds to act on off-chain data.",
    href: `${kalpStudio}how-oracles-connect-smart-contracts-to-real-world-data-0d3a8883aa2c`,
  },
];

export const videos = [
  { id: "WNV7FuIuNxE", series: "BYOD · Workshop", title: "Build a crowdfunding dApp with Go and Next.js", duration: "1 hr 20 min" },
  { id: "cagy8mLLCAw", series: "BYOD · Workshop", title: "Build a certification dApp with soulbound tokens", duration: "1 hr 52 min" },
  { id: "Hx_vW1UZ80g", series: "Behind the Studio · Episode 2", title: "BUILD by Kalp Studio: blockchain hackathons and Web3 events", duration: "35 min" },
];
