"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  const { data: session } = useSession();

  return (
    <div className="text-center py-12 px-6 rounded-2xl bg-linear-to-br from-violet-500/10 via-blue-500/10 to-emerald-500/10 border border-white/5">
      <h2 className="text-3xl font-bold tracking-tight mb-3">
        Start Your GiveWei Journey
      </h2>
      <p className="text-muted-foreground max-w-md mx-auto mb-8">
        Join the future of creator funding. Set up your page in under a minute
        and start receiving ETH donations with zero fees.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {session ? (
          <Button asChild size="lg" className="text-base px-8">
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
        ) : (
          <>
            <Button asChild size="lg" className="text-base px-8">
              <Link href="/login">Create Your Page</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-base px-8"
            >
              <Link href="/login">Learn More</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
