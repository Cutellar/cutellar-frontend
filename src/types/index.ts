export type AssetCategory =
  | "music"
  | "video"
  | "image"
  | "3d-model"
  | "font"
  | "template"
  | "code"
  | "other";

export type LicenseTier = {
  id: string;
  name: string;
  description: string;
  price: string;
  currency: string;
  permissions: string[];
  maxDownloads?: number;
  attributionRequired: boolean;
  commercialUse: boolean;
  derivativeWorks: boolean;
};

export type Asset = {
  id: string;
  title: string;
  description: string;
  category: AssetCategory;
  tags: string[];
  creatorId: string;
  creatorName: string;
  creatorAvatar?: string;
  thumbnailUrl: string;
  previewUrls: string[];
  fileUrl: string;
  fileSize: number;
  fileType: string;
  licenseTiers: LicenseTier[];
  contractAddress?: string;
  createdAt: string;
  updatedAt: string;
  downloads: number;
  rating: number;
  reviewCount: number;
  derivativeOf?: string;
  derivatives?: Asset[];
};

export type User = {
  id: string;
  stellarAddress: string;
  displayName: string;
  avatar?: string;
  bio?: string;
  assetsCreated: number;
  assetsOwned: number;
  totalEarnings: string;
  joinedAt: string;
};

export type Transaction = {
  id: string;
  assetId: string;
  assetTitle: string;
  buyerAddress: string;
  sellerAddress: string;
  licenseTierId: string;
  licenseTierName: string;
  amount: string;
  currency: string;
  txHash: string;
  status: "pending" | "confirmed" | "failed";
  createdAt: string;
};

export type AssetFilters = {
  category?: AssetCategory;
  minPrice?: string;
  maxPrice?: string;
  search?: string;
  sortBy?: "newest" | "popular" | "price-low" | "price-high" | "rating";
  page?: number;
  limit?: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
