"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Star, Download, ExternalLink } from "lucide-react";
import { useAsset, usePurchaseAsset } from "@/hooks/use-assets";
import { useWallet } from "@/hooks/use-wallet";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LicenseTierSelector } from "@/components/assets/license-tier-selector";
import { formatFileSize, timeAgo, CATEGORY_LABELS } from "@/lib/utils";

export default function AssetDetailPage() {
  const params = useParams();
  const router = useRouter();
  const assetId = params.id as string;
  const { data: asset, isLoading, error } = useAsset(assetId);
  const { address, connected } = useWallet();
  const purchaseMutation = usePurchaseAsset();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-48 bg-gray-200 rounded" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="aspect-video bg-gray-200 rounded-xl" />
            <div className="space-y-4">
              <div className="h-10 w-3/4 bg-gray-200 rounded" />
              <div className="h-4 w-1/2 bg-gray-200 rounded" />
              <div className="h-32 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !asset) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-900">Asset not found</h1>
        <p className="mt-2 text-gray-600">The asset you are looking for does not exist.</p>
        <Link href="/assets" className="mt-6 inline-block">
          <Button variant="secondary">Back to Browse</Button>
        </Link>
      </div>
    );
  }

  const handlePurchase = async () => {
    if (!selectedTier || !address) return;
    try {
      await purchaseMutation.mutateAsync({
        assetId: asset.id,
        licenseTierId: selectedTier,
        buyerAddress: address,
      });
      router.push("/profile");
    } catch (err) {
      console.error("Purchase failed:", err);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/assets"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Browse
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={asset.thumbnailUrl || "/placeholder.svg"}
              alt={asset.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          {asset.previewUrls.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
              {asset.previewUrls.map((url, idx) => (
                <div
                  key={idx}
                  className="relative h-20 w-28 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 border-2 border-transparent hover:border-indigo-400 cursor-pointer transition-colors"
                >
                  <Image src={url} alt={`Preview ${idx + 1}`} fill className="object-cover" sizes="112px" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <Badge variant="info" className="mb-2">
                  {CATEGORY_LABELS[asset.category] || asset.category}
                </Badge>
                <h1 className="text-2xl font-bold text-gray-900">{asset.title}</h1>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4" />
                {asset.rating.toFixed(1)} ({asset.reviewCount} reviews)
              </span>
              <span className="flex items-center gap-1">
                <Download className="h-4 w-4" />
                {asset.downloads} downloads
              </span>
              <span>{formatFileSize(asset.fileSize)}</span>
              <span>{asset.fileType}</span>
            </div>
          </div>

          <div>
            <Link
              href={`/profile?address=${asset.creatorId}`}
              className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-50 transition-colors"
            >
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                <span className="text-sm font-medium text-indigo-700">
                  {asset.creatorName.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{asset.creatorName}</p>
                <p className="text-xs text-gray-500">{timeAgo(asset.createdAt)}</p>
              </div>
            </Link>
          </div>

          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                {asset.description}
              </p>
            </CardContent>
          </Card>

          {asset.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {asset.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Choose License</h3>
            <LicenseTierSelector
              tiers={asset.licenseTiers}
              selected={selectedTier}
              onSelect={setSelectedTier}
            />
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handlePurchase}
              disabled={!selectedTier || !connected}
              loading={purchaseMutation.isPending}
              className="flex-1"
              size="lg"
            >
              <ShoppingCart className="h-4 w-4" />
              {!connected ? "Connect Wallet to Buy" : !selectedTier ? "Select a License" : "Purchase"}
            </Button>
          </div>

          {asset.contractAddress && (
            <div className="rounded-lg bg-gray-50 border border-gray-200 p-3">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="font-medium">Contract:</span>
                <code className="font-mono">{asset.contractAddress}</code>
                <a
                  href={`https://stellar.expert/explorer/testnet/contract/${asset.contractAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-indigo-600 hover:text-indigo-700"
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
