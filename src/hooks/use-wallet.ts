"use client";

import { create } from "zustand";
import * as freighter from "@stellar/freighter-api";

interface WalletState {
  address: string | null;
  connected: boolean;
  connecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
}

export const useWallet = create<WalletState>((set) => ({
  address: null,
  connected: false,
  connecting: false,

  connect: async () => {
    set({ connecting: true });
    try {
      const isAllowed = await freighter.isAllowed();
      if (!isAllowed.isAllowed) {
        await freighter.requestAccess();
      }
      const result = await freighter.getAddress();
      if (result.error) throw new Error(String(result.error));
      set({ address: result.address, connected: true, connecting: false });
    } catch (err) {
      console.error("Wallet connection failed:", err);
      set({ connecting: false, connected: false, address: null });
    }
  },

  disconnect: () => {
    set({ address: null, connected: false });
  },
}));
