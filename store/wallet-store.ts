import { create } from "zustand";

type WalletStore = {
  savedAddress: string | null;
  setSavedAddress: (address: string | null) => void;
};

export const useWalletStore = create<WalletStore>((set) => ({
  savedAddress: null,
  setSavedAddress: (savedAddress) => set({ savedAddress }),
}));
