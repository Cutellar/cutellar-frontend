"use client";

import { AssetCard } from "./asset-card";
import { Loader2 } from "lucide-react";
import type { Asset } from "@/types";

interface AssetGridProps {
  assets: Asset[];
  loading?: boolean;
}

export function AssetGrid({ assets, loading }: AssetGridProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (assets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <span className="text-2xl">📦</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900">No assets found</h3>
        <p className="mt-1 text-sm text-gray-500 max-w-sm">
          Try adjusting your filters or check back later for new creator assets.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {assets.map((asset) => (
        <AssetCard key={asset.id} asset={asset} />
      ))}
    </div>
  );
}
