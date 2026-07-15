# Cutellar Frontend

[![CI](https://github.com/Cutellar/cutellar-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/Cutellar/cutellar-frontend/actions/workflows/ci.yml)
[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)

A decentralized marketplace for creator assets, built on the Stellar blockchain with Soroban smart contracts.

Buy, sell, and license digital assets including music, video, images, 3D models, fonts, templates, and code. Smart contract-enforced licensing with instant payments and transparent derivative chains.

## Features

- **Browse & Search** — Filter assets by category, price, rating, and popularity
- **Multi-Tier Licensing** — Personal, commercial, and extended license options enforced on-chain
- **Wallet Integration** — Connect with Stellar wallets via Freighter
- **Instant Payments** — Low-fee, near-instant transactions on Stellar
- **Derivative Chains** — Build on existing work with automatic attribution and revenue splits
- **IPFS Storage** — Decentralized asset storage via Pinata/IPFS
- **Creator Profiles** — View creator earnings, assets, and transaction history
- **Responsive Design** — Works on desktop, tablet, and mobile

## Screenshots

<!-- Add screenshots here -->

| Browse Assets | Asset Detail | Sell Form |
|---|---|---|
| ![Browse](docs/screenshots/browse.png) | ![Detail](docs/screenshots/detail.png) | ![Sell](docs/screenshots/sell.png) |

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| State | Zustand, React Query v5 |
| Blockchain | Stellar SDK, Soroban |
| Wallet | Freighter API |
| Storage | IPFS via Pinata |
| CI | GitHub Actions |

## Architecture

```
┌─────────────────────────────────────────┐
│              Next.js App                │
├──────────┬──────────┬───────────────────┤
│  Pages   │Components│     Hooks         │
│  (App    │ (UI,     │ (use-wallet,      │
│  Router) │ Layout,  │  use-assets,      │
│          │ Assets)  │  use-contract)    │
├──────────┴──────────┴───────────────────┤
│              Lib Layer                  │
│  (api.ts, stellar.ts, utils.ts)         │
├─────────────────────────────────────────┤
│           External Services             │
│  Stellar RPC │ Horizon │ IPFS │ Backend │
└─────────────────────────────────────────┘
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- A Stellar wallet (Freighter browser extension)

### Installation

```bash
git clone https://github.com/Cutellar/cutellar-frontend.git
cd cutellar-frontend
npm install
```

### Configuration

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your values:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_CONTRACT_ADDRESS=your_contract_address_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## API Reference

The frontend communicates with a backend API:

| Endpoint | Method | Description |
|---|---|---|
| `/api/assets` | GET | List assets with filters |
| `/api/assets/:id` | GET | Get asset details |
| `/api/assets` | POST | Create new asset |
| `/api/users/:address` | GET | Get user profile |
| `/api/users/:address/assets` | GET | Get user assets |
| `/api/users/:address/transactions` | GET | Get transaction history |
| `/api/purchases` | POST | Purchase asset license |
| `/api/upload` | POST | Upload file to IPFS |

## Smart Contract

The marketplace uses a Soroban smart contract for:

- Asset registration and metadata storage
- License tier management
- Payment processing and escrow
- Derivative chain tracking
- Revenue distribution

Contract source: [cutellar-contracts](https://github.com/cutellar/cutellar-contracts)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup and guidelines.

## License

GPL-3.0 License. See [LICENSE](LICENSE).
