"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type CreatorType = {
  id: string;
  name: string;
  username: string;
  walletAddress: string | null;
  image: string | null;
};

export function CreatorHeader({ creator }: { creator: CreatorType }) {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <Card className="border-white/10 bg-card/80 backdrop-blur-xl text-center relative overflow-visible">
      {/* Wallet Connection Status */}
      <div className="absolute top-4 right-4">
        {isConnected ? (
          <div className="flex flex-col items-end gap-1">
            <Badge
              variant="secondary"
              className="bg-emerald-500/20 text-emerald-400 text-xs"
            >
              ● Connected
            </Badge>
            <span className="text-muted-foreground font-mono text-[10px]">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </span>
            <button
              onClick={() => disconnect()}
              className="text-destructive text-[10px] hover:underline"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <Button
            variant="link"
            size="sm"
            className="text-xs"
            onClick={() => connect({ connector: injected() })}
          >
            Connect Wallet
          </Button>
        )}
      </div>

      <CardHeader className="pt-10 pb-2">
        <Avatar className="w-20 h-20 mx-auto mb-3">
          {creator.image ? (
            <AvatarImage src={creator.image} alt={creator.name} />
          ) : null}
          <AvatarFallback className="text-2xl font-bold bg-linear-to-tr from-violet-500 to-blue-500 text-white">
            {creator.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-2xl">{creator.name}</CardTitle>
        <CardDescription className="text-base">
          @{creator.username}
        </CardDescription>
      </CardHeader>

      {!creator.walletAddress && (
        <CardContent>
          <Alert className="bg-destructive/10 border-destructive/20">
            <AlertDescription className="text-destructive text-sm">
              This creator has not set up a receiving wallet yet. Donations are
              disabled.
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}
