"use client";

import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui/button";

export function DashboardHeader() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);

  const handleLogout = async () => {
    await signOut();
    useAuthStore.getState().clearUser();
    router.push("/");
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold">Creator Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage your profile and wallet settings
        </p>
      </div>
      <div className="flex gap-3">
        {user?.username && (
          <Button variant="outline" size="sm" asChild>
            <a href={`/u/${user.username}`} target="_blank">
              View Public Page
            </a>
          </Button>
        )}
        <Button variant="destructive" size="sm" onClick={handleLogout}>
          Sign Out
        </Button>
      </div>
    </div>
  );
}
