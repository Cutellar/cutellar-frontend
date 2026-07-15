import Link from "next/link";
import { ArrowRight, Coins, Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Coins,
    title: "Stellar-Powered Payments",
    description: "Instant, low-fee transactions on Stellar. Pay in XLM or USDC for any asset.",
  },
  {
    icon: Shield,
    title: "On-Chain Licensing",
    description: "License terms enforced by Soroban smart contracts. Your rights are immutable.",
  },
  {
    icon: Zap,
    title: "Instant Delivery",
    description: "Assets delivered instantly via IPFS. No waiting, no middlemen.",
  },
  {
    icon: Globe,
    title: "Derivative Chains",
    description: "Build on existing work with transparent attribution. Revenue splits are automatic.",
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              The open marketplace for creator assets
            </h1>
            <p className="mt-6 text-lg leading-8 text-indigo-100 max-w-2xl">
              Buy, sell, and license digital assets on the Stellar blockchain. Music, video, images,
              3D models, and more. Smart contract-enforced licensing with instant payments and
              transparent derivative chains.
            </p>
            <div className="mt-10 flex items-center gap-x-4">
              <Link
                href="/assets"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-indigo-700 shadow-sm hover:bg-indigo-50 transition-colors"
              >
                Browse Assets
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Start Selling
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Cutellar?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            A creator-first marketplace where licensing is transparent, payments are instant, and
            attribution is permanent.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100">
                <feature.icon className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to join the decentralized creator economy?
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Connect your Stellar wallet and start trading creator assets in minutes. No sign-up
            required.
          </p>
          <div className="mt-10">
            <Link
              href="/assets"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-indigo-500 transition-colors"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
