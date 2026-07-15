"use client";

import { useState } from "react";
import { Upload, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useWallet } from "@/hooks/use-wallet";
import { useCreateAsset } from "@/hooks/use-assets";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { AssetCategory, LicenseTier } from "@/types";

const categoryOptions: { value: AssetCategory; label: string }[] = [
  { value: "music", label: "Music" },
  { value: "video", label: "Video" },
  { value: "image", label: "Image" },
  { value: "3d-model", label: "3D Model" },
  { value: "font", label: "Font" },
  { value: "template", label: "Template" },
  { value: "code", label: "Code" },
  { value: "other", label: "Other" },
];

export default function SellPage() {
  const router = useRouter();
  const { address, connected } = useWallet();
  const createAsset = useCreateAsset();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<AssetCategory>("image");
  const [tags, setTags] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [previewImages] = useState<File[]>([]);
  const [licenseTiers, setLicenseTiers] = useState<LicenseTier[]>([
    {
      id: "personal",
      name: "Personal",
      description: "For personal, non-commercial use",
      price: "0",
      currency: "XLM",
      permissions: ["Personal use", "Up to 1 project"],
      attributionRequired: false,
      commercialUse: false,
      derivativeWorks: false,
    },
    {
      id: "commercial",
      name: "Commercial",
      description: "For commercial projects and client work",
      price: "0",
      currency: "XLM",
      permissions: ["Personal use", "Commercial use", "Unlimited projects"],
      attributionRequired: false,
      commercialUse: true,
      derivativeWorks: false,
    },
    {
      id: "extended",
      name: "Extended",
      description: "Full rights including derivative works",
      price: "0",
      currency: "XLM",
      permissions: ["Personal use", "Commercial use", "Derivative works", "Resale rights"],
      attributionRequired: false,
      commercialUse: true,
      derivativeWorks: true,
    },
  ]);

  const updateTierPrice = (tierId: string, price: string) => {
    setLicenseTiers((prev) =>
      prev.map((t) => (t.id === tierId ? { ...t, price } : t))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !address) return;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("tags", tags);
    formData.append("file", file);
    formData.append("creatorAddress", address);
    if (thumbnail) formData.append("thumbnail", thumbnail);
    previewImages.forEach((img) => formData.append("previews", img));
    formData.append("licenseTiers", JSON.stringify(licenseTiers));

    try {
      await createAsset.mutateAsync(formData);
      router.push("/profile");
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  if (!connected) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-900">Connect Your Wallet</h1>
        <p className="mt-4 text-gray-600">
          You need to connect a Stellar wallet to list assets for sale.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/assets"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Browse
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">List Asset for Sale</h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Asset Details</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="My Awesome Asset"
              required
            />
            <Textarea
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your asset, its use cases, and any important details..."
              rows={4}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AssetCategory)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                >
                  {categoryOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                label="Tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="music, beat, lofi"
                helperText="Comma-separated"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">Files</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Asset File *</label>
              <div className="flex items-center gap-4">
                <label className="flex-1 cursor-pointer rounded-lg border-2 border-dashed border-gray-300 p-6 text-center hover:border-indigo-400 transition-colors">
                  <Upload className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600">
                    {file ? file.name : "Click to upload your asset"}
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    required
                  />
                </label>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Thumbnail</label>
                <label className="cursor-pointer rounded-lg border border-gray-300 p-4 text-center hover:border-indigo-400 transition-colors block">
                  <p className="text-sm text-gray-600">{thumbnail ? thumbnail.name : "Upload thumbnail"}</p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
                  />
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-900">License Tiers</h2>
            <p className="text-sm text-gray-500">Set pricing for each license level. Set to 0 for free.</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {licenseTiers.map((tier) => (
              <div key={tier.id} className="rounded-lg border border-gray-200 p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{tier.name}</h3>
                    <p className="text-xs text-gray-500">{tier.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      value={tier.price}
                      onChange={(e) => updateTierPrice(tier.id, e.target.value)}
                      placeholder="0.00"
                      className="w-28"
                    />
                    <span className="text-sm text-gray-500">XLM</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {tier.permissions.map((perm) => (
                    <span
                      key={perm}
                      className="text-[10px] bg-gray-100 text-gray-600 rounded px-1.5 py-0.5"
                    >
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Link href="/assets">
            <Button variant="ghost" type="button">Cancel</Button>
          </Link>
          <Button type="submit" loading={createAsset.isPending} size="lg">
            <Upload className="h-4 w-4" />
            List Asset
          </Button>
        </div>
      </form>
    </div>
  );
}
