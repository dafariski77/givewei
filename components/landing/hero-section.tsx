"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  const { data: session, isPending } = useSession();

  return (
    <div className="text-center mb-16">
      <Image
        src="/logo.png"
        alt="GiveWei"
        width={80}
        height={80}
        className="mx-auto mb-6 rounded-2xl"
      />

      <Badge
        variant="secondary"
        className="mb-6 px-4 py-1.5 text-xs tracking-wider uppercase"
      >
        Web3 Donation Platform
      </Badge>

      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-r from-white via-zinc-300 to-zinc-500">
        GiveWei
      </h1>

      <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
        Support your favorite creators directly on the blockchain. Zero fees,
        instant settlement, fully transparent.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {isPending ? (
          <div className="animate-pulse bg-muted h-12 w-40 rounded-lg" />
        ) : session ? (
          <Button asChild size="lg" className="text-base px-8">
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
        ) : (
          <Button asChild size="lg" className="text-base px-8">
            <Link href="/login">Get Started</Link>
          </Button>
        )}
      </div>
    </div>
  );
}
