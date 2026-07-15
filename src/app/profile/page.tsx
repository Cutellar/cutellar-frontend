"use client";

import { useWallet } from "@/hooks/use-wallet";
import { useQuery } from "@tanstack/react-query";
import * as api from "@/lib/api";
import { AssetGrid } from "@/components/assets/asset-grid";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { truncateAddress, formatPrice, timeAgo } from "@/lib/utils";
import { Wallet, Package, DollarSign, Clock } from "lucide-react";

export default function ProfilePage() {
  const { address, connected } = useWallet();

  const { data: user } = useQuery({
    queryKey: ["user", address],
    queryFn: () => api.getUser(address!),
    enabled: !!address,
  });

  const { data: assets, isLoading: assetsLoading } = useQuery({
    queryKey: ["user-assets", address],
    queryFn: () => api.getUserAssets(address!),
    enabled: !!address,
  });

  const { data: transactions } = useQuery({
    queryKey: ["user-transactions", address],
    queryFn: () => api.getUserTransactions(address!),
    enabled: !!address,
  });

  if (!connected) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="mx-auto h-16 w-16 rounded-full bg-indigo-100 flex items-center justify-center mb-6">
          <Wallet className="h-8 w-8 text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Connect Your Wallet</h1>
        <p className="mt-4 text-gray-600 max-w-md mx-auto">
          Connect your Stellar wallet to view your profile, assets, and transaction history.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
        <p className="mt-2 text-gray-500">
          Your wallet: <code className="text-sm bg-gray-100 px-2 py-0.5 rounded">{truncateAddress(address || "", 10)}</code>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <Package className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{user?.assetsCreated ?? assets?.length ?? 0}</p>
            <p className="text-sm text-gray-500">Assets Created</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {user?.totalEarnings ? formatPrice(user.totalEarnings) : "0.00 XLM"}
            </p>
            <p className="text-sm text-gray-500">Total Earnings</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {transactions?.length ?? 0}
            </p>
            <p className="text-sm text-gray-500">Transactions</p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Your Assets</h2>
      </div>
      <AssetGrid assets={assets || []} loading={assetsLoading} />

      {transactions && transactions.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
          <Card>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Asset
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      License
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {transactions.slice(0, 10).map((tx) => (
                    <tr key={tx.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{tx.assetTitle}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{tx.licenseTierName}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {formatPrice(tx.amount, tx.currency)}
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          variant={
                            tx.status === "confirmed"
                              ? "success"
                              : tx.status === "pending"
                              ? "warning"
                              : "danger"
                          }
                        >
                          {tx.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{timeAgo(tx.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
