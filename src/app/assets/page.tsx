"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useAssets } from "@/hooks/use-assets";
import { AssetGrid } from "@/components/assets/asset-grid";
import { cn } from "@/lib/utils";
import type { AssetCategory, AssetFilters } from "@/types";

const categories: { value: AssetCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "music", label: "Music" },
  { value: "video", label: "Video" },
  { value: "image", label: "Image" },
  { value: "3d-model", label: "3D Model" },
  { value: "font", label: "Font" },
  { value: "template", label: "Template" },
  { value: "code", label: "Code" },
  { value: "other", label: "Other" },
];

const sortOptions: { value: AssetFilters["sortBy"]; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most Popular" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export default function AssetsPage() {
  const [filters, setFilters] = useState<AssetFilters>({
    category: undefined,
    sortBy: "newest",
    search: "",
    page: 1,
    limit: 20,
  });

  const { data, isLoading } = useAssets(filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Browse Assets</h1>
        <p className="mt-2 text-gray-600">
          Discover creator assets on Stellar. Filter by category, price, and more.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search assets..."
              value={filters.search || ""}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value, page: 1 }))}
              className="w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters((f) => ({ ...f, sortBy: e.target.value as AssetFilters["sortBy"] }))}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() =>
              setFilters((f) => ({
                ...f,
                category: cat.value === "all" ? undefined : cat.value,
                page: 1,
              }))
            }
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              (filters.category === cat.value || (cat.value === "all" && !filters.category))
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <AssetGrid assets={data?.data || []} loading={isLoading} />
      </div>

      {data && data.totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setFilters((f) => ({ ...f, page }))}
              className={cn(
                "h-9 w-9 rounded-lg text-sm font-medium transition-colors",
                page === filters.page
                  ? "bg-indigo-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
