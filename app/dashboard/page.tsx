"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuthStore } from "@/store/auth-store";
import { useWalletStore } from "@/store/wallet-store";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { WalletSetupCard } from "@/components/dashboard/wallet-setup-card";

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const setUser = useAuthStore((s) => s.setUser);
  const setSavedAddress = useWalletStore((s) => s.setSavedAddress);

  // Sync session data into Zustand stores
  useEffect(() => {
    if (session?.user) {
      const u = session.user as any;
      setUser({
        id: u.id,
        name: u.name,
        username: u.username,
        email: u.email,
        walletAddress: u.walletAddress || null,
        image: u.image || null,
      });
      setSavedAddress(u.walletAddress || null);
    }
  }, [session, setUser, setSavedAddress]);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  if (isPending || !session)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );

  return (
    <div className="min-h-screen p-4 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 -z-10" />

      <div className="max-w-4xl mx-auto w-full space-y-6">
        <DashboardHeader />
        <ProfileCard />
        <WalletSetupCard />
      </div>
    </div>
  );
}
