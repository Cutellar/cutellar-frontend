"use client";

import { useState, useCallback } from "react";
import { invokeContract, getAddress } from "@/lib/stellar";

interface ContractState {
  loading: boolean;
  error: string | null;
  result: unknown;
}

export function useContract(contractAddress: string) {
  const [state, setState] = useState<ContractState>({
    loading: false,
    error: null,
    result: null,
  });

  const invoke = useCallback(
    async (method: string, args: unknown[]) => {
      setState({ loading: true, error: null, result: null });
      try {
        const sender = await getAddress();
        const result = await invokeContract(contractAddress, method, args, sender);
        setState({ loading: false, error: null, result });
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Transaction failed";
        setState({ loading: false, error: message, result: null });
        throw err;
      }
    },
    [contractAddress]
  );

  const purchaseLicense = useCallback(
    (assetId: string, licenseTierId: string) => {
      return invoke("purchase_license", [assetId, licenseTierId]);
    },
    [invoke]
  );

  const listAsset = useCallback(
    (title: string, metadataUri: string, price: string, licenseTerms: string) => {
      return invoke("list_asset", [title, metadataUri, price, licenseTerms]);
    },
    [invoke]
  );

  return {
    ...state,
    invoke,
    purchaseLicense,
    listAsset,
  };
}
