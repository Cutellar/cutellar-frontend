"use client";

import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";
import { Check } from "lucide-react";
import type { LicenseTier } from "@/types";

interface LicenseTierSelectorProps {
  tiers: LicenseTier[];
  selected: string | null;
  onSelect: (tierId: string) => void;
}

export function LicenseTierSelector({ tiers, selected, onSelect }: LicenseTierSelectorProps) {
  return (
    <div className="space-y-3">
      {tiers.map((tier) => {
        const isSelected = selected === tier.id;
        return (
          <button
            key={tier.id}
            onClick={() => onSelect(tier.id)}
            className={cn(
              "w-full text-left rounded-xl border-2 p-4 transition-all",
              isSelected
                ? "border-indigo-600 bg-indigo-50 shadow-sm"
                : "border-gray-200 bg-white hover:border-gray-300"
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-gray-900">{tier.name}</h4>
                  {isSelected && (
                    <div className="h-5 w-5 rounded-full bg-indigo-600 flex items-center justify-center">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                  )}
                </div>
                <p className="mt-1 text-xs text-gray-500">{tier.description}</p>
                <div className="mt-2 flex flex-wrap gap-1">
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
              <div className="ml-4 text-right">
                <span className="text-lg font-bold text-gray-900">
                  {formatPrice(tier.price, tier.currency)}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
