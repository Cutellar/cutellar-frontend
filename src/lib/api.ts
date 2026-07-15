import type {
  Asset,
  AssetFilters,
  PaginatedResponse,
  User,
  Transaction,
  ApiResponse,
} from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const errorBody = await res.text().catch(() => "");
    throw new Error(`API error ${res.status}: ${errorBody}`);
  }

  return res.json();
}

export async function getAssets(
  filters?: AssetFilters
): Promise<PaginatedResponse<Asset>> {
  const params = new URLSearchParams();
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        params.append(key, String(value));
      }
    });
  }
  const query = params.toString();
  return fetchApi<PaginatedResponse<Asset>>(`/api/assets${query ? `?${query}` : ""}`);
}

export async function getAsset(id: string): Promise<Asset> {
  return fetchApi<Asset>(`/api/assets/${id}`);
}

export async function createAsset(
  data: FormData
): Promise<ApiResponse<Asset>> {
  return fetchApi<ApiResponse<Asset>>("/api/assets", {
    method: "POST",
    body: data,
    headers: {},
  });
}

export async function getUser(address: string): Promise<User> {
  return fetchApi<User>(`/api/users/${address}`);
}

export async function getUserAssets(
  address: string
): Promise<Asset[]> {
  return fetchApi<Asset[]>(`/api/users/${address}/assets`);
}

export async function getUserTransactions(
  address: string
): Promise<Transaction[]> {
  return fetchApi<Transaction[]>(`/api/users/${address}/transactions`);
}

export async function purchaseAsset(
  assetId: string,
  licenseTierId: string,
  buyerAddress: string
): Promise<ApiResponse<Transaction>> {
  return fetchApi<ApiResponse<Transaction>>("/api/purchases", {
    method: "POST",
    body: JSON.stringify({ assetId, licenseTierId, buyerAddress }),
  });
}

export async function uploadToIPFS(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Upload failed");
  const data = await res.json();
  return data.cid;
}
