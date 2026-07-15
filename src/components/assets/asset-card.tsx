import Link from "next/link";
import Image from "next/image";
import { Star, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice, CATEGORY_LABELS } from "@/lib/utils";
import type { Asset } from "@/types";

interface AssetCardProps {
  asset: Asset;
}

export function AssetCard({ asset }: AssetCardProps) {
  const lowestPrice = asset.licenseTiers.length > 0
    ? asset.licenseTiers.reduce((min, tier) =>
        parseFloat(tier.price) < parseFloat(min.price) ? tier : min
      )
    : null;

  return (
    <Link href={`/assets/${asset.id}`}>
      <Card className="group overflow-hidden transition-shadow hover:shadow-md cursor-pointer">
        <div className="relative aspect-video bg-gray-100 overflow-hidden">
          <Image
            src={asset.thumbnailUrl || "/placeholder.svg"}
            alt={asset.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-2 left-2">
            <Badge variant="info">{CATEGORY_LABELS[asset.category] || asset.category}</Badge>
          </div>
          {asset.derivativeOf && (
            <div className="absolute top-2 right-2">
              <Badge variant="warning">Derivative</Badge>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
            {asset.title}
          </h3>
          <p className="mt-1 text-xs text-gray-500 truncate">{asset.creatorName}</p>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {lowestPrice && (
                <span className="text-sm font-bold text-gray-900">
                  from {formatPrice(lowestPrice.price)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Download className="h-3 w-3" />
                {asset.downloads}
              </span>
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3" />
                {asset.rating.toFixed(1)}
              </span>
            </div>
          </div>
          {asset.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {asset.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-[10px] text-gray-400 bg-gray-50 rounded px-1.5 py-0.5">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
