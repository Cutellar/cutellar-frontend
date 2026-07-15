# Contributing to Cutellar Frontend

Thanks for your interest in contributing to Cutellar. This guide will help you get started.

## Development Setup

```bash
# Clone the repo
git clone https://github.com/cutellar/cutellar-frontend.git
cd cutellar-frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Start the dev server
npm run dev
```

The app runs at `http://localhost:3000`.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | TypeScript type check |

## Project Structure

```
src/
├── app/           # Next.js App Router pages
├── components/    # React components (ui/, layout/, assets/, wallet/)
├── hooks/         # Custom React hooks
├── lib/           # Utilities, API client, Stellar SDK config
└── types/         # TypeScript type definitions
```

## Code Style

- TypeScript strict mode, no `any` types
- Tailwind CSS for all styling, use `cn()` utility for conditional classes
- Components use `forwardRef` where appropriate
- Hooks follow React Query patterns for data fetching

## Pull Request Process

1. Create a branch from `main`
2. Make your changes with clean commits
3. Run `npm run lint` and `npx tsc --noEmit`
4. Ensure `npm run build` passes
5. Open a PR with the template

## Stellar Development

- Always test on testnet first
- Use Freighter for wallet interactions
- Contract calls go through `src/lib/stellar.ts`
- API calls go through `src/lib/api.ts`
