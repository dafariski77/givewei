"use client";

import { useCallback } from "react";
import { formatEther } from "viem";
import { useAccount, useConnect, useReadContract } from "wagmi";
import { injected } from "wagmi/connectors";

import {
  DONATION_CONTRACT_ADDRESS,
  DONATION_CONTRACT_ABI,
} from "@/lib/contract";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { CreatorHeader } from "@/components/creator/creator-header";
import { DonationForm } from "@/components/creator/donation-form";
import { DonationList } from "@/components/creator/donation-list";

type CreatorType = {
  id: string;
  name: string;
  username: string;
  walletAddress: string | null;
  image: string | null;
};

type DonationDetails = {
  donor: string;
  receiver: string;
  amount: string;
  message: string;
  timestamp: string;
};

export default function CreatorProfile({ creator }: { creator: CreatorType }) {
  const { isConnected } = useAccount();
  const { connect } = useConnect();

  const { data: donationsData, refetch: refetchDonations } = useReadContract({
    address: DONATION_CONTRACT_ADDRESS as `0x${string}`,
    abi: DONATION_CONTRACT_ABI,
    functionName: "getDonations",
  });

  const handleDonationConfirmed = useCallback(() => {
    refetchDonations();
  }, [refetchDonations]);

  // Filter donations specific to this creator
  const filteredDonations: DonationDetails[] = ((donationsData as any[]) || [])
    .filter(
      (donation: any) =>
        creator.walletAddress &&
        donation.receiver.toLowerCase() === creator.walletAddress.toLowerCase(),
    )
    .map((donation: any) => ({
      donor: donation.donor,
      receiver: donation.receiver,
      amount: formatEther(donation.amount),
      message: donation.message,
      timestamp: new Date(Number(donation.timestamp) * 1000).toLocaleString(),
    }))
    .reverse();

  return (
    <div className="min-h-screen flex justify-center p-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 -z-10" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-violet-500/8 rounded-full blur-3xl -z-10" />

      <div className="max-w-2xl w-full space-y-6">
        <CreatorHeader creator={creator} />

        {creator.walletAddress && (
          <Card className="border-white/10 bg-card/80 backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Support {creator.name}</CardTitle>
              <CardDescription>
                Send ETH directly to their wallet via smart contract.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!isConnected ? (
                <div className="text-center py-8 space-y-4">
                  <p className="text-muted-foreground">
                    Connect your wallet to make a donation
                  </p>
                  <Button
                    onClick={() => connect({ connector: injected() })}
                    size="lg"
                  >
                    Connect MetaMask
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <DonationForm
                    creatorName={creator.name}
                    creatorWalletAddress={creator.walletAddress}
                    onDonationConfirmed={handleDonationConfirmed}
                  />

                  <Separator className="bg-white/5" />

                  <DonationList
                    donations={filteredDonations}
                    creatorName={creator.name}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
