"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAccount, useConnect } from "wagmi";
import { injected } from "wagmi/connectors";
import { toast } from "sonner";

import { useWalletStore } from "@/store/wallet-store";
import { walletSchema, type WalletFormData } from "@/lib/schemas";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export function WalletSetupCard() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();

  const savedAddress = useWalletStore((s) => s.savedAddress);
  const setSavedAddress = useWalletStore((s) => s.setSavedAddress);

  const form = useForm<WalletFormData>({
    resolver: zodResolver(walletSchema),
    defaultValues: { walletAddress: "" },
  });

  useEffect(() => {
    if (savedAddress && !form.getValues("walletAddress")) {
      form.setValue("walletAddress", savedAddress);
    }
  }, [savedAddress, form]);

  const onSubmit = async (data: WalletFormData) => {
    try {
      const res = await fetch("/api/user/update-wallet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress: data.walletAddress }),
      });

      if (res.ok) {
        setSavedAddress(data.walletAddress);
        toast.success("Wallet updated successfully!");
        setTimeout(() => window.location.reload(), 1500);
      } else {
        throw new Error("Failed to update wallet");
      }
    } catch (err: any) {
      toast.error(err.message || "Error updating wallet");
    }
  };

  return (
    <Card className="border-white/10 bg-card/80 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-lg">Wallet Setup</CardTitle>
        <CardDescription>
          Link a wallet address to receive donations directly.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {savedAddress ? (
          <Alert className="bg-emerald-500/10 border-emerald-500/20">
            <AlertDescription className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-sm text-emerald-400">
                  Receiving Wallet Active
                </p>
                <p className="font-mono text-xs mt-1 text-emerald-300/80">
                  {savedAddress}
                </p>
              </div>
              <Badge
                variant="secondary"
                className="bg-emerald-500/20 text-emerald-400"
              >
                Active
              </Badge>
            </AlertDescription>
          </Alert>
        ) : (
          <Alert className="bg-amber-500/10 border-amber-500/20">
            <AlertDescription className="text-amber-400">
              You haven&apos;t set up a receiving wallet yet!
            </AlertDescription>
          </Alert>
        )}

        <Separator className="bg-white/5" />

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="walletAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Receiving Wallet Address</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="0x..."
                      className="font-mono"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="text-sm">
                {!isConnected ? (
                  <Button
                    type="button"
                    variant="link"
                    className="p-0 h-auto text-primary"
                    onClick={() => connect({ connector: injected() })}
                  >
                    Connect MetaMask to auto-fill
                  </Button>
                ) : (
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-emerald-500/20 text-emerald-400"
                    >
                      MetaMask Connected
                    </Badge>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-xs"
                      onClick={() =>
                        address && form.setValue("walletAddress", address)
                      }
                    >
                      Use this address
                    </Button>
                  </div>
                )}
              </div>

              <Button
                type="submit"
                disabled={
                  form.formState.isSubmitting ||
                  !form.watch("walletAddress") ||
                  form.watch("walletAddress") === savedAddress
                }
              >
                {form.formState.isSubmitting
                  ? "Saving..."
                  : "Save Wallet Address"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
