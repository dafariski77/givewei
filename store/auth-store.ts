import { create } from "zustand";

type UserData = {
  id: string;
  name: string;
  username: string;
  email: string;
  walletAddress: string | null;
  image: string | null;
};

type AuthStore = {
  user: UserData | null;
  setUser: (user: UserData) => void;
  clearUser: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}));
