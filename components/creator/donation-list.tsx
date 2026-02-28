"use client";

import { useAccount } from "wagmi";
import { Badge } from "@/components/ui/badge";

type DonationDetails = {
  donor: string;
  receiver: string;
  amount: string;
  message: string;
  timestamp: string;
};

type Props = {
  donations: DonationDetails[];
  creatorName: string;
};

export function DonationList({ donations, creatorName }: Props) {
  const { address } = useAccount();

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Recent Supporters</h3>

      {donations.length === 0 ? (
        <p className="text-muted-foreground text-center italic py-4 text-sm">
          {creatorName} hasn&apos;t received any donations yet. Be the first!
        </p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
          {donations.map((donation, index) => (
            <div
              key={index}
              className="rounded-lg p-4 border border-white/5 bg-white/[0.02]"
            >
              <div className="flex justify-between items-start mb-2">
                <span
                  className="font-semibold truncate block w-48 text-sm"
                  title={donation.donor}
                >
                  {donation.donor.toLowerCase() === address?.toLowerCase()
                    ? "You"
                    : `${donation.donor.slice(0, 6)}...${donation.donor.slice(-4)}`}
                </span>
                <Badge
                  variant="secondary"
                  className="bg-emerald-500/20 text-emerald-400"
                >
                  {donation.amount} ETH
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm mb-2">
                &quot;{donation.message}&quot;
              </p>
              <p className="text-muted-foreground/60 text-xs text-right">
                {donation.timestamp}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
